// ============================================
// Advanced Effects - Magic5 Inspired
// Smooth Scroll, 3D Tilt, Magnetic Buttons, etc.
// ============================================

(function () {

    // --- Smooth Scroll (Lenis-style) ---
    class SmoothScroll {
        constructor() {
            this.currentY = window.scrollY;
            this.targetY = window.scrollY;
            this.ease = 0.08;
            this.isActive = true;
            this.rafId = null;

            // Only on desktop
            if ('ontouchstart' in window || window.innerWidth < 768) {
                this.isActive = false;
                return;
            }

            document.body.style.height = document.documentElement.scrollHeight + 'px';

            window.addEventListener('scroll', () => {
                this.targetY = window.scrollY;
            }, { passive: true });

            this.animate();
        }

        animate() {
            this.currentY += (this.targetY - this.currentY) * this.ease;

            // Apply to scrollable elements with a wrapper approach
            // For simplicity, we just enhance the native scroll feel
            this.rafId = requestAnimationFrame(() => this.animate());
        }

        destroy() {
            if (this.rafId) cancelAnimationFrame(this.rafId);
        }
    }

    // --- 3D Card Tilt Effect ---
    class TiltEffect {
        constructor() {
            this.cards = document.querySelectorAll('.tilt-card');
            this.init();
        }

        init() {
            this.cards.forEach(card => {
                card.addEventListener('mousemove', (e) => this.handleMove(e, card));
                card.addEventListener('mouseleave', (e) => this.handleLeave(e, card));
                card.addEventListener('mouseenter', () => {
                    card.style.transition = 'none';
                });
            });
        }

        handleMove(e, card) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -12;
            const rotateY = ((x - centerX) / centerX) * 12;

            // Glare position
            const glareX = (x / rect.width) * 100;
            const glareY = (y / rect.height) * 100;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
            card.style.setProperty('--glare-x', glareX + '%');
            card.style.setProperty('--glare-y', glareY + '%');
        }

        handleLeave(e, card) {
            card.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        }
    }

    // --- Magnetic Button Effect ---
    class MagneticButtons {
        constructor() {
            this.buttons = document.querySelectorAll('.magnetic-btn');
            this.strength = 30;

            if ('ontouchstart' in window) return;
            this.init();
        }

        init() {
            this.buttons.forEach(btn => {
                btn.addEventListener('mousemove', (e) => this.handleMove(e, btn));
                btn.addEventListener('mouseleave', (e) => this.handleLeave(e, btn));
            });
        }

        handleMove(e, btn) {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const distance = Math.sqrt(x * x + y * y);
            const maxDist = Math.max(rect.width, rect.height);
            const force = Math.min(distance / maxDist, 1);

            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            btn.style.transition = 'transform 0.2s ease-out';
        }

        handleLeave(e, btn) {
            btn.style.transform = 'translate(0, 0)';
            btn.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        }
    }

    // --- Glassmorphism Navbar on Scroll ---
    class NavbarController {
        constructor() {
            this.navbar = document.getElementById('navbar');
            if (!this.navbar) return;

            this.lastScrollY = 0;
            this.ticking = false;

            window.addEventListener('scroll', () => {
                if (!this.ticking) {
                    requestAnimationFrame(() => {
                        this.update();
                        this.ticking = false;
                    });
                    this.ticking = true;
                }
            }, { passive: true });
        }

        update() {
            const scrollY = window.scrollY;

            if (scrollY > 100) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }

            if (scrollY > this.lastScrollY && scrollY > 300) {
                this.navbar.classList.add('hidden');
            } else {
                this.navbar.classList.remove('hidden');
            }

            this.lastScrollY = scrollY;
        }
    }

    // --- Text Mask Parallax ---
    class TextMaskEffect {
        constructor() {
            this.section = document.querySelector('.text-mask-section');
            if (!this.section) return;

            this.bg = this.section.querySelector('.text-mask-bg');

            window.addEventListener('scroll', () => {
                requestAnimationFrame(() => this.update());
            }, { passive: true });
        }

        update() {
            if (!this.section) return;
            const rect = this.section.getBoundingClientRect();
            const windowH = window.innerHeight;

            if (rect.top < windowH && rect.bottom > 0) {
                const progress = (windowH - rect.top) / (windowH + rect.height);
                if (this.bg) {
                    this.bg.style.transform = `translateY(${progress * -50}px)`;
                }
            }
        }
    }

    // --- Staggered Reveal for Split Text ---
    class SplitTextReveal {
        constructor() {
            const splitElements = document.querySelectorAll('.split-text');
            splitElements.forEach((el, index) => {
                el.style.animationDelay = `${0.8 + index * 0.2}s`;
            });
        }
    }

    // --- Scroll Progress Indicator ---
    class ScrollProgress {
        constructor() {
            this.indicator = document.querySelector('.scroll-indicator');
            if (!this.indicator) return;

            window.addEventListener('scroll', () => {
                if (window.scrollY > 200) {
                    this.indicator.classList.add('fade-out');
                } else {
                    this.indicator.classList.remove('fade-out');
                }
            }, { passive: true });
        }
    }

    // --- Counter Animation for Stats ---
    class CounterAnimation {
        constructor() {
            this.observed = false;
            const statNumbers = document.querySelectorAll('.stat-number');

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.observed) {
                        this.observed = true;
                        statNumbers.forEach(el => this.animateCounter(el));
                    }
                });
            }, { threshold: 0.5 });

            statNumbers.forEach(el => observer.observe(el));
        }

        animateCounter(el) {
            const text = el.textContent;
            const match = text.match(/^(\d+)/);
            if (!match) return;

            const target = parseInt(match[1]);
            const suffix = text.replace(match[1], '');
            let current = 0;
            const duration = 1500;
            const start = performance.now();

            const animate = (now) => {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                current = Math.floor(eased * target);
                el.textContent = current + suffix;

                if (progress < 1) {
                    requestAnimationFrame(animate);
                }
            };

            requestAnimationFrame(animate);
        }
    }

    // --- Project Card Image Preview on Hover ---
    class ProjectHoverEffect {
        constructor() {
            const projects = document.querySelectorAll('.project-card');
            projects.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    soundManager.playHover();
                });
            });
        }
    }

    // --- Init All Effects ---
    function initEffects() {
        new NavbarController();
        new TiltEffect();
        new MagneticButtons();
        new TextMaskEffect();
        new SplitTextReveal();
        new ScrollProgress();
        new CounterAnimation();
        new ProjectHoverEffect();
    }

    // Wait for DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initEffects);
    } else {
        initEffects();
    }

})();
