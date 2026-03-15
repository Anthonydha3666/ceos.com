// ============================================
// Full-Screen Navigation Menu
// ============================================

class MenuController {
    constructor() {
        this.isOpen = false;
        this.overlay = document.getElementById('menu-overlay');
        this.menuBtn = document.getElementById('menu-btn');
        this.closeBtn = document.getElementById('menu-close-btn');
        this.menuItems = document.querySelectorAll('.menu-item');
        this.body = document.body;

        this.bindEvents();
    }

    bindEvents() {
        // Open menu
        this.menuBtn.addEventListener('click', () => this.open());
        this.menuBtn.addEventListener('mouseenter', () => soundManager.playHover());

        // Close menu
        this.closeBtn.addEventListener('click', () => this.close());
        this.closeBtn.addEventListener('mouseenter', () => soundManager.playHover());

        // Close with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) this.close();
        });

        // Close when clicking overlay background
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay) this.close();
        });

        // Menu item hover and click sounds
        this.menuItems.forEach(item => {
            item.addEventListener('mouseenter', () => soundManager.playHover());
            item.addEventListener('click', () => soundManager.playClick());
        });
    }

    open() {
        if (this.isOpen) return;
        this.isOpen = true;
        soundManager.playMenuOpen();

        this.overlay.classList.add('active');
        this.body.style.overflow = 'hidden';

        // Staggered entrance of menu items
        this.menuItems.forEach((item, i) => {
            item.style.transitionDelay = `${0.1 + i * 0.08}s`;
            item.classList.add('visible');
        });

        // Animate menu button to X
        this.menuBtn.classList.add('hidden');
        this.closeBtn.classList.add('visible');
    }

    close() {
        if (!this.isOpen) return;
        this.isOpen = false;
        soundManager.playMenuClose();

        // Reverse stagger
        this.menuItems.forEach((item, i) => {
            const reverseIndex = this.menuItems.length - 1 - i;
            item.style.transitionDelay = `${reverseIndex * 0.05}s`;
            item.classList.remove('visible');
        });

        setTimeout(() => {
            this.overlay.classList.remove('active');
            this.body.style.overflow = '';
        }, 300);

        this.menuBtn.classList.remove('hidden');
        this.closeBtn.classList.remove('visible');
    }
}
