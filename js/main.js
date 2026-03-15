// ============================================
// Main Application Logic
// ============================================

(function () {
    // --- Preloader ---
    const preloader = document.getElementById('preloader');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const heroSection = document.getElementById('hero');

    let progress = 0;
    const preloaderInterval = setInterval(() => {
        progress += Math.random() * 12 + 3;
        if (progress >= 100) {
            progress = 100;
            clearInterval(preloaderInterval);

            setTimeout(() => {
                preloader.classList.add('fade-out');
                document.body.classList.add('loaded');

                // Initialize sound on first interaction indicator
                soundManager.init();

                setTimeout(() => {
                    preloader.style.display = 'none';
                    soundManager.playTransition();
                    soundManager.playAmbient();
                    initParallax();
                    initTypingEffect();
                    initCornerElements();
                }, 600);
            }, 400);
        }
        progressBar.style.width = `${progress}%`;
        progressText.textContent = `${Math.floor(progress)}%`;
    }, 80);

    // --- Mouse Parallax ---
    function initParallax() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        const heroText = document.querySelector('.hero-text-container');

        let mouseX = 0, mouseY = 0;
        let currentX = 0, currentY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        });

        function animate() {
            currentX += (mouseX - currentX) * 0.06;
            currentY += (mouseY - currentY) * 0.06;

            parallaxElements.forEach(el => {
                const speed = parseFloat(el.dataset.parallax) || 1;
                const x = currentX * speed * 20;
                const y = currentY * speed * 20;
                el.style.transform = `translate(${x}px, ${y}px)`;
            });

            if (heroText) {
                heroText.style.transform = `translate(${currentX * 8}px, ${currentY * 8}px)`;
            }

            requestAnimationFrame(animate);
        }
        animate();
    }

    // --- Custom Cursor ---
    const cursor = document.getElementById('custom-cursor');
    const cursorDot = document.getElementById('cursor-dot');

    if (cursor && cursorDot) {
        let cursorX = 0, cursorY = 0;
        let dotX = 0, dotY = 0;

        document.addEventListener('mousemove', (e) => {
            cursorX = e.clientX;
            cursorY = e.clientY;
            dotX = e.clientX;
            dotY = e.clientY;
            cursorDot.style.left = dotX + 'px';
            cursorDot.style.top = dotY + 'px';
        });

        function animateCursor() {
            const dx = cursorX - parseFloat(cursor.style.left || cursorX);
            const dy = cursorY - parseFloat(cursor.style.top || cursorY);
            const currentLeft = parseFloat(cursor.style.left || cursorX);
            const currentTop = parseFloat(cursor.style.top || cursorY);

            cursor.style.left = (currentLeft + dx * 0.15) + 'px';
            cursor.style.top = (currentTop + dy * 0.15) + 'px';

            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Scale cursor on interactive elements
        const interactives = document.querySelectorAll('a, button, .corner-element, .menu-item');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('cursor-hover');
                cursorDot.classList.add('dot-hover');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('cursor-hover');
                cursorDot.classList.remove('dot-hover');
            });
        });

        // Hide cursor on mobile
        if ('ontouchstart' in window) {
            cursor.style.display = 'none';
            cursorDot.style.display = 'none';
        }
    }

    // --- Typing Effect for Subtitle ---
    function initTypingEffect() {
        const subtitle = document.getElementById('typing-subtitle');
        if (!subtitle) return;

        const text = subtitle.dataset.text || 'Building the future, one line at a time.';
        subtitle.textContent = '';
        subtitle.style.opacity = '1';

        let i = 0;
        function type() {
            if (i < text.length) {
                subtitle.textContent += text[i];
                soundManager.playKeystroke();
                i++;
                setTimeout(type, 50 + Math.random() * 40);
            }
        }
        setTimeout(type, 800);
    }

    // --- Corner Elements Hover Effects ---
    function initCornerElements() {
        const corners = document.querySelectorAll('.corner-element');
        corners.forEach(el => {
            el.addEventListener('mouseenter', () => {
                soundManager.playHover();
                el.classList.add('hovered');
            });
            el.addEventListener('mouseleave', () => {
                el.classList.remove('hovered');
            });
            el.addEventListener('click', () => {
                soundManager.playClick();
            });
        });
    }

    // --- SVG Filter Animation for Liquid Text ---
    function initLiquidText() {
        const turbulence = document.querySelector('#liquid-filter feTurbulence');
        if (!turbulence) return;

        let seed = 0;
        function animateTurbulence() {
            seed += 0.5;
            turbulence.setAttribute('seed', Math.floor(seed));
            requestAnimationFrame(animateTurbulence);
        }
        animateTurbulence();
    }
    initLiquidText();

    // --- Initialize AudioContext on first user interaction ---
    const initAudioOnInteraction = () => {
        soundManager.init();
        document.removeEventListener('click', initAudioOnInteraction);
        document.removeEventListener('touchstart', initAudioOnInteraction);
        document.removeEventListener('mousemove', initAudioOnInteraction);
    };
    document.addEventListener('click', initAudioOnInteraction);
    document.addEventListener('touchstart', initAudioOnInteraction);
    document.addEventListener('mousemove', initAudioOnInteraction);

    // --- Initialize Menu after DOM ready ---
    document.addEventListener('DOMContentLoaded', () => {
        // Menu is initialized only if overlay exists
        if (document.getElementById('menu-overlay')) {
            window.menuController = new MenuController();
        }
    });

    // If DOM already loaded
    if (document.readyState !== 'loading') {
        if (document.getElementById('menu-overlay')) {
            window.menuController = new MenuController();
        }
    }

    // --- Noise grain canvas ---
    function initNoiseCanvas() {
        const canvas = document.getElementById('noise-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = 256;
        canvas.height = 256;

        function drawNoise() {
            const imageData = ctx.createImageData(canvas.width, canvas.height);
            const data = imageData.data;
            for (let i = 0; i < data.length; i += 4) {
                const v = Math.random() * 255;
                data[i] = v;
                data[i + 1] = v;
                data[i + 2] = v;
                data[i + 3] = 15; // very subtle
            }
            ctx.putImageData(imageData, 0, 0);
            requestAnimationFrame(drawNoise);
        }
        drawNoise();
    }
    initNoiseCanvas();

})();
