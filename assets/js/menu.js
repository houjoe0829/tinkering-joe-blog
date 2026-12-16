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

    // 手动通过语言菜单切换时，记录偏好，不再弹出自动语言提示条
    const DISMISS_KEY = 'lang-banner-dismissed';
    function markBannerDismissed() {
        try {
            localStorage.setItem(DISMISS_KEY, '1');
        } catch (e) {}
    }

    document.querySelectorAll('#menu .lang-option').forEach(function(link) {
        link.addEventListener('click', markBannerDismissed);
    });

    // 根据浏览器语言展示顶部轻提示条（不强制跳转）
    const banner = document.getElementById('lang-suggest-banner');
    if (banner) {
        let dismissed = false;
        try {
            dismissed = localStorage.getItem(DISMISS_KEY) === '1';
        } catch (e) {}

        if (!dismissed) {
            const currentLang = banner.dataset.currentLang || '';
            const isHome = banner.dataset.isHome === '1';
            let translations = {};
            try {
                translations = JSON.parse(banner.dataset.translations || '{}');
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

            const COPY = {
                'en': {
                    home: 'This blog is also available in English.',
                    page: 'This page is also available in English.',
                    cta: 'Switch to English \u2192',
                    dismiss: 'Dismiss language suggestion'
                },
                'ja': {
                    home: 'このブログは日本語でもご覧いただけます。',
                    page: 'このページは日本語でもご覧いただけます。',
                    cta: '日本語に切り替え \u2192',
                    dismiss: '言語の案内を閉じる'
                },
                'zh-cn': {
                    home: '本博客提供中文版本。',
                    page: '本文提供中文版本。',
                    cta: '切换到中文 \u2192',
                    dismiss: '关闭语言提示'
                }
            };

            if (targetUrl && COPY[preferredLang]) {
                const textEl = banner.querySelector('.lang-suggest-text');
                const linkEl = banner.querySelector('.lang-suggest-link');
                const closeBtn = banner.querySelector('.lang-suggest-close');
                const copy = COPY[preferredLang];

                banner.setAttribute('lang', preferredLang);
                if (textEl) {
                    textEl.textContent = isHome ? copy.home : copy.page;
                }
                if (linkEl) {
                    linkEl.textContent = copy.cta;
                    linkEl.setAttribute('href', targetUrl);
                    linkEl.setAttribute('hreflang', preferredLang);
                }
                if (closeBtn) {
                    closeBtn.setAttribute('aria-label', copy.dismiss);
                    closeBtn.addEventListener('click', function() {
                        banner.hidden = true;
                        markBannerDismissed();
                    });
                }

                banner.hidden = false;
            }
        }
    }
});
