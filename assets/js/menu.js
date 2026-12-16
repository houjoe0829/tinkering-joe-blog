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
});
