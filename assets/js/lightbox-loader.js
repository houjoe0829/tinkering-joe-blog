(function() {
    var currentScript = document.currentScript || document.querySelector('script[data-pswp-css]');
    if (!currentScript) return;

    var dataset = currentScript.dataset || {};
    var ASSET_CONFIG = {
        css: {
            href: dataset.pswpCss,
            integrity: dataset.pswpCssSri
        },
        coreJs: {
            src: dataset.pswpCore,
            integrity: dataset.pswpCoreSri
        },
        lightboxJs: {
            src: dataset.pswpLightbox,
            integrity: dataset.pswpLightboxSri
        }
    };

    if (!ASSET_CONFIG.css.href || !ASSET_CONFIG.coreJs.src || !ASSET_CONFIG.lightboxJs.src) {
        return;
    }

    var loadPromise = null;
    var boundGalleries = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
    var lightboxOptionsBase = {
        children: 'a.post-image-zoom',
        bgOpacity: 1,
        zoom: false,
        wheelToZoom: true,
        showHideAnimationType: 'zoom',
        imageClickAction: 'zoom',
        tapAction: 'close',
        paddingFn: function(viewportSize) {
            if (viewportSize.x < 768) {
                return { top: 56, bottom: 64, left: 16, right: 16 };
            }
            return { top: 56, bottom: 72, left: 72, right: 72 };
        }
    };

    function syncImageSize(link, img) {
        if (!link || !img) return false;
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
            link.setAttribute('data-pswp-width', String(img.naturalWidth));
            link.setAttribute('data-pswp-height', String(img.naturalHeight));
            return true;
        }
        return false;
    }

    function resolveCaption(link) {
        if (!link) return '';
        var parent = link.parentElement;
        var nextEl = (parent && parent.tagName === 'P') ? parent.nextElementSibling : link.nextElementSibling;
        if (nextEl && nextEl.tagName === 'DIV') {
            var em = nextEl.querySelector('em');
            if (em && em.textContent.trim()) {
                return em.textContent.trim();
            }
        }
        var img = link.querySelector('img');
        return (img && img.alt) ? img.alt.trim() : '';
    }

    function isZoomableImage(img) {
        if (!img || img.tagName !== 'IMG') return false;
        if (img.classList.contains('site-favicon') || img.classList.contains('in-text') || img.classList.contains('no-zoom')) {
            return false;
        }
        if (img.closest('.sky-eye-embed, .sky-eye-detail')) return false;
        return Boolean(img.closest('.post-content'));
    }

    function preparePostImages(root) {
        var galleries = [];
        if (root && root.classList && root.classList.contains('post-content')) {
            galleries = [root];
        } else {
            galleries = Array.prototype.slice.call((root || document).querySelectorAll('.post-content'));
        }
        galleries.forEach(function(gallery) {
            var rawImgs = gallery.querySelectorAll('img:not(.site-favicon):not(.in-text):not(.no-zoom)');
            rawImgs.forEach(function(img) {
                if (img.closest('.sky-eye-embed, .sky-eye-detail')) return;
                var existingAnchor = img.closest('a');
                if (existingAnchor) {
                    if (existingAnchor.classList.contains('post-image-zoom')) {
                        syncImageSize(existingAnchor, img);
                        if (!img.complete) {
                            img.addEventListener('load', function() { syncImageSize(existingAnchor, img); }, { once: true });
                        }
                    }
                    return;
                }
                var src = img.getAttribute('src');
                if (!src) return;
                var anchor = document.createElement('a');
                anchor.href = src;
                anchor.className = 'post-image-zoom';
                anchor.target = '_blank';
                anchor.rel = 'noopener';
                img.parentNode.insertBefore(anchor, img);
                anchor.appendChild(img);
                syncImageSize(anchor, img);
                if (!img.complete) {
                    img.addEventListener('load', function() { syncImageSize(anchor, img); }, { once: true });
                }
            });
        });
    }

    function loadStylesheet(meta) {
        return new Promise(function(resolve, reject) {
            var existing = document.querySelector('link[data-pswp-asset="css"]');
            if (existing) {
                if (existing.sheet) {
                    resolve();
                    return;
                }
                existing.addEventListener('load', resolve, { once: true });
                existing.addEventListener('error', reject, { once: true });
                return;
            }
            var link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = meta.href;
            if (meta.integrity) {
                link.integrity = meta.integrity;
            }
            link.crossOrigin = 'anonymous';
            link.setAttribute('data-pswp-asset', 'css');
            link.addEventListener('load', resolve, { once: true });
            link.addEventListener('error', function() {
                link.remove();
                reject(new Error('Failed to load PhotoSwipe CSS'));
            }, { once: true });
            document.head.appendChild(link);
        });
    }

    function loadScript(meta, key) {
        return new Promise(function(resolve, reject) {
            var existing = document.querySelector('script[data-pswp-asset="' + key + '"]');
            if (existing) {
                if (existing.dataset.loaded === '1') {
                    resolve();
                    return;
                }
                existing.addEventListener('load', resolve, { once: true });
                existing.addEventListener('error', reject, { once: true });
                return;
            }
            var script = document.createElement('script');
            script.src = meta.src;
            if (meta.integrity) {
                script.integrity = meta.integrity;
            }
            script.crossOrigin = 'anonymous';
            script.async = false;
            script.setAttribute('data-pswp-asset', key);
            script.addEventListener('load', function() {
                script.dataset.loaded = '1';
                resolve();
            }, { once: true });
            script.addEventListener('error', function() {
                script.remove();
                reject(new Error('Failed to load ' + key));
            }, { once: true });
            document.head.appendChild(script);
        });
    }

    function loadPhotoSwipeAssets() {
        if (typeof PhotoSwipeLightbox !== 'undefined' && typeof PhotoSwipe !== 'undefined') {
            return Promise.resolve();
        }
        if (loadPromise) return loadPromise;

        loadPromise = Promise.all([
            loadStylesheet(ASSET_CONFIG.css),
            loadScript(ASSET_CONFIG.coreJs, 'core'),
            loadScript(ASSET_CONFIG.lightboxJs, 'lightbox')
        ]).then(function() {
            if (typeof PhotoSwipeLightbox === 'undefined' || typeof PhotoSwipe === 'undefined') {
                throw new Error('PhotoSwipe globals unavailable');
            }
        }).catch(function(err) {
            loadPromise = null;
            throw err;
        });

        return loadPromise;
    }

    function createGalleryLightbox(gallery) {
        if (boundGalleries && boundGalleries.has(gallery)) {
            return gallery._pswpLightbox;
        }
        if (gallery._pswpLightbox) {
            return gallery._pswpLightbox;
        }

        var options = Object.assign({}, lightboxOptionsBase, {
            gallery: gallery,
            pswpModule: PhotoSwipe
        });
        var lb = new PhotoSwipeLightbox(options);

        // 在读取每个 slide 数据时，确保拿到真实图片宽高，防止比例失真
        lb.addFilter('domItemData', function(itemData, element) {
            var img = element.querySelector('img');
            if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
                itemData.w = img.naturalWidth;
                itemData.h = img.naturalHeight;
                element.setAttribute('data-pswp-width', String(img.naturalWidth));
                element.setAttribute('data-pswp-height', String(img.naturalHeight));
            }
            return itemData;
        });

        // 兜底：懒加载图片在灯箱中首次加载完成时，同步修正真实宽高比
        lb.on('contentLoadImage', function(e) {
            var content = e.content;
            if (!content || !content.element) return;
            var imgEl = content.element;
            var applyRealSize = function() {
                if (imgEl.naturalWidth > 0 && imgEl.naturalHeight > 0) {
                    if (content.data.w !== imgEl.naturalWidth || content.data.h !== imgEl.naturalHeight) {
                        content.data.w = imgEl.naturalWidth;
                        content.data.h = imgEl.naturalHeight;
                        if (content.data.element) {
                            content.data.element.setAttribute('data-pswp-width', String(imgEl.naturalWidth));
                            content.data.element.setAttribute('data-pswp-height', String(imgEl.naturalHeight));
                        }
                        if (lb.pswp) {
                            lb.pswp.refreshSlideContent(content.index);
                        }
                    }
                }
            };
            if (imgEl.complete) {
                applyRealSize();
            } else {
                imgEl.addEventListener('load', applyRealSize, { once: true });
            }
        });

        // 注册底部极简图注，单图时隐藏计数器
        lb.on('uiRegister', function() {
            var pswp = lb.pswp;
            if (pswp && pswp.getNumItems() <= 1 && pswp.element) {
                pswp.element.classList.add('pswp--single-item');
            }
            pswp.ui.registerElement({
                name: 'custom-caption',
                order: 9,
                isButton: false,
                appendTo: 'root',
                html: '',
                onInit: function(el, pswpInstance) {
                    pswpInstance.on('change', function() {
                        var currSlide = pswpInstance.currSlide;
                        var triggerEl = currSlide && currSlide.data ? currSlide.data.element : null;
                        var text = resolveCaption(triggerEl);
                        if (text) {
                            el.textContent = text;
                            el.style.display = '';
                        } else {
                            el.textContent = '';
                            el.style.display = 'none';
                        }
                    });
                }
            });
        });

        lb.init();
        gallery._pswpLightbox = lb;
        if (boundGalleries) {
            boundGalleries.add(gallery);
        }
        return lb;
    }

    function warmUpAssets(target) {
        if (!target || typeof target.closest !== 'function') return;
        if (target.closest('.post-content a.post-image-zoom') || isZoomableImage(target)) {
            loadPhotoSwipeAssets().catch(function() {});
        }
    }

    document.addEventListener('pointerenter', function(event) {
        warmUpAssets(event.target);
    }, true);

    document.addEventListener('touchstart', function(event) {
        warmUpAssets(event.target);
    }, { passive: true });

    document.addEventListener('click', function(event) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }
        var target = event.target;
        if (!target || typeof target.closest !== 'function') return;

        var clickedGallery = target.closest('.post-content');
        if (!clickedGallery) return;

        if (isZoomableImage(target)) {
            preparePostImages(clickedGallery);
        }

        var anchor = target.closest('a.post-image-zoom');
        if (!anchor || !clickedGallery.contains(anchor)) return;

        var img = anchor.querySelector('img');
        syncImageSize(anchor, img);

        // 已经绑定过该容器时，交由 PhotoSwipeLightbox 自己的 click 监听处理
        if (clickedGallery._pswpLightbox) return;

        event.preventDefault();

        var anchors = Array.prototype.slice.call(clickedGallery.querySelectorAll('a.post-image-zoom'));
        var clickedIndex = anchors.indexOf(anchor);
        if (clickedIndex < 0) clickedIndex = 0;

        loadPhotoSwipeAssets().then(function() {
            preparePostImages(clickedGallery);
            var lb = createGalleryLightbox(clickedGallery);
            lb.loadAndOpen(clickedIndex, { gallery: clickedGallery });
        }).catch(function() {
            window.open(anchor.href, '_blank', 'noopener');
        });
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() { preparePostImages(document); });
    } else {
        preparePostImages(document);
    }
})();
