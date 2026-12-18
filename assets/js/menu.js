document.addEventListener('DOMContentLoaded', function() {
    const triggers = document.querySelectorAll('#menu .menu-trigger');

    function closeAllMenus() {
        document.querySelectorAll('#menu li.active').forEach(function(item) {
            item.classList.remove('active');
            const trigger = item.querySelector(':scope > .menu-trigger');
            if (trigger) {
                trigger.setAttribute('aria-expanded', 'false');
            }
        });
    }

    triggers.forEach(function(trigger) {
        trigger.addEventListener('click', function(event) {
            event.preventDefault();
            event.stopPropagation();

            const parentLi = this.parentElement;
            const willOpen = !parentLi.classList.contains('active');

            closeAllMenus();

            if (willOpen) {
                parentLi.classList.add('active');
                this.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // 点击菜单外区域时收起
    document.addEventListener('click', function(event) {
        document.querySelectorAll('#menu li.active').forEach(function(menuItem) {
            if (!menuItem.contains(event.target)) {
                menuItem.classList.remove('active');
                const trigger = menuItem.querySelector(':scope > .menu-trigger');
                if (trigger) {
                    trigger.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });

    // 按 Escape 键收起展开的菜单
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeAllMenus();
        }
    });

    // 手动通过语言菜单切换时，记录偏好，不再弹出自动语言提示弹窗
    const DISMISS_KEY = 'lang-banner-dismissed';
    function markBannerDismissed() {
        try {
            localStorage.setItem(DISMISS_KEY, '1');
        } catch (e) {}
    }

    document.querySelectorAll('#menu .lang-option').forEach(function(link) {
        link.addEventListener('click', markBannerDismissed);
    });

    // 根据浏览器语言展示居中轻弹窗（不强制跳转，选择一次后记住偏好）
    const modal = document.getElementById('lang-suggest-modal');
    if (modal) {
        let dismissed = false;
        try {
            dismissed = localStorage.getItem(DISMISS_KEY) === '1';
        } catch (e) {}

        if (!dismissed) {
            const currentLang = modal.dataset.currentLang || '';
            const isHome = modal.dataset.isHome === '1';
            let translations = {};
            try {
                translations = JSON.parse(modal.dataset.translations || '{}');
            } catch (e) {}

            const browserLangs = (navigator.languages && navigator.languages.length)
                ? navigator.languages
                : [navigator.language || ''];

            let preferredLang = null;
            for (let i = 0; i < browserLangs.length; i++) {
                const raw = String(browserLangs[i] || '').toLowerCase();
                if (raw.startsWith('zh')) {
                    preferredLang = 'zh-cn';
                    break;
                }
                if (raw.startsWith('en')) {
                    preferredLang = 'en';
                    break;
                }
                if (raw.startsWith('ja')) {
                    preferredLang = 'ja';
                    break;
                }
            }

            const targetUrl = preferredLang && preferredLang !== currentLang
                ? translations[preferredLang]
                : null;

            const LANG_NAMES = {
                'zh-cn': '中文',
                'en': 'English',
                'ja': '日本語'
            };

            const currentLangName = LANG_NAMES[currentLang] || currentLang;

            const COPY = {
                'en': {
                    title: 'English Version Available',
                    home: 'This blog is also available in English. Would you like to switch?',
                    page: 'This page is also available in English. Would you like to switch?',
                    cta: 'Switch to English',
                    stay: 'Stay in ' + currentLangName,
                    dismiss: 'Close language suggestion'
                },
                'ja': {
                    title: '日本語版があります',
                    home: 'このブログは日本語でもご覧いただけます。切り替えますか？',
                    page: 'このページは日本語でもご覧いただけます。切り替えますか？',
                    cta: '日本語に切り替える',
                    stay: currentLangName + 'のまま読む',
                    dismiss: '言語の案内を閉じる'
                },
                'zh-cn': {
                    title: '提供中文版本',
                    home: '本博客提供中文版本，是否切换到中文阅读？',
                    page: '本文提供中文版本，是否切换到中文阅读？',
                    cta: '切换到中文',
                    stay: '继续阅读 ' + currentLangName,
                    dismiss: '关闭语言提示'
                }
            };

            if (targetUrl && COPY[preferredLang]) {
                const dialogEl = modal.querySelector('.lang-suggest-dialog');
                const titleEl = modal.querySelector('.lang-suggest-title');
                const descEl = modal.querySelector('.lang-suggest-desc');
                const primaryLink = modal.querySelector('.lang-suggest-primary');
                const secondaryBtn = modal.querySelector('.lang-suggest-secondary');
                const closeBtn = modal.querySelector('.lang-suggest-close');
                const copy = COPY[preferredLang];

                function closeModal() {
                    modal.hidden = true;
                    document.body.classList.remove('lang-modal-open');
                    markBannerDismissed();
                }

                modal.setAttribute('lang', preferredLang);
                if (titleEl) {
                    titleEl.textContent = copy.title;
                }
                if (descEl) {
                    descEl.textContent = isHome ? copy.home : copy.page;
                }
                if (primaryLink) {
                    primaryLink.textContent = copy.cta;
                    primaryLink.setAttribute('href', targetUrl);
                    primaryLink.setAttribute('hreflang', preferredLang);
                    primaryLink.addEventListener('click', markBannerDismissed);
                }
                if (secondaryBtn) {
                    secondaryBtn.textContent = copy.stay;
                }
                if (closeBtn) {
                    closeBtn.setAttribute('aria-label', copy.dismiss);
                }

                modal.querySelectorAll('[data-lang-dismiss="1"]').forEach(function(el) {
                    el.addEventListener('click', closeModal);
                });

                document.addEventListener('keydown', function(event) {
                    if (event.key === 'Escape' && !modal.hidden) {
                        closeModal();
                    }
                });

                modal.hidden = false;
                document.body.classList.add('lang-modal-open');
                if (dialogEl) {
                    dialogEl.focus();
                }
            }
        }
    }
});
