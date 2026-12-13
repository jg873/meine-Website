document.addEventListener('DOMContentLoaded', () => {
    
        // 1. HORIZONTALER SWIPE (DESKTOP: SCROLL-TRACK / MOBILE: NATIVES TOUCH-SWIPE)
    const hWrapper = document.querySelector('.horizontal-scroll-wrapper');
    const hTrack = document.getElementById('horizontal-track');
    const navbar = document.getElementById('main-navbar');

    let targetProgress = 0;
    let currentProgress = 0;
    let cachedScrollableDistance = 1;
    let lastWidth = window.innerWidth;

    const isMobile = () => window.innerWidth <= 768;

    const measureDimensions = () => {
        if (!hWrapper) return;
        const stickyEl = hWrapper.querySelector('.horizontal-sticky');
        const stickyHeight = stickyEl ? stickyEl.offsetHeight : window.innerHeight;
        cachedScrollableDistance = Math.max(1, hWrapper.offsetHeight - stickyHeight);
    };

    const updateTargetScroll = () => {
        if (!hWrapper) return;
        const rect = hWrapper.getBoundingClientRect();

        if (isMobile()) {
            // Auf dem Handy: Navbar einblenden, sobald man nach unten aus dem Hero scrollt
            if (rect.bottom <= window.innerHeight * 0.25) {
                navbar.classList.add('visible');
                navbar.setAttribute('aria-hidden', 'false');
            } else {
                navbar.classList.remove('visible');
                navbar.setAttribute('aria-hidden', 'true');
            }
            return;
        }

        let raw = -rect.top / cachedScrollableDistance;
        targetProgress = Math.max(0, Math.min(1, raw));

        const stickyEl = hWrapper.querySelector('.horizontal-sticky');
        const stickyHeight = stickyEl ? stickyEl.offsetHeight : window.innerHeight;

        if (rect.bottom <= stickyHeight * 0.88) {
            navbar.classList.add('visible');
            navbar.setAttribute('aria-hidden', 'false');
        } else {
            navbar.classList.remove('visible');
            navbar.setAttribute('aria-hidden', 'true');
        }
    };

    const animateHorizontalTrack = () => {
        if (hTrack && !isMobile()) {
            currentProgress += (targetProgress - currentProgress) * 0.14;
            if (Math.abs(targetProgress - currentProgress) < 0.0005) {
                currentProgress = targetProgress;
            }
            const translateX = -currentProgress * 100;
            hTrack.style.transform = `translate3d(${translateX}vw, 0, 0)`;
        }
        requestAnimationFrame(animateHorizontalTrack);
    };

    measureDimensions();
    updateTargetScroll();
    currentProgress = targetProgress;
    requestAnimationFrame(animateHorizontalTrack);

    window.addEventListener('scroll', updateTargetScroll, { passive: true });
    window.addEventListener('resize', () => {
        if (window.innerWidth !== lastWidth) {
            lastWidth = window.innerWidth;
            measureDimensions();
        }
        updateTargetScroll();
    });

    // 2. SCROLL REVEAL FÜR UNTERE INHALTE
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealEls.forEach(el => observer.observe(el));

    // 3. WORT-FÜR-WORT SCROLL-HIGHLIGHT
    const highlightBlocks = document.querySelectorAll('.scroll-highlight');
    highlightBlocks.forEach(block => {
        const words = block.textContent.trim().split(/\s+/);
        block.innerHTML = words.map(word => `<span class="word">${word}</span>`).join(' ');
    });

    const updateScrollText = () => {
        const windowHeight = window.innerHeight;

        highlightBlocks.forEach(block => {
            const rect = block.getBoundingClientRect();
            const wordSpans = block.querySelectorAll('.word');
            
            const start = windowHeight * 0.85;
            const end = windowHeight * 0.3;
            let progress = (start - rect.top) / (start - end);
            progress = Math.max(0, Math.min(1, progress));

            const activeCount = Math.floor(progress * wordSpans.length);
            wordSpans.forEach((span, index) => {
                if (index <= activeCount) {
                    span.classList.add('active');
                } else {
                    span.classList.remove('active');
                }
            });
        });
    };

    window.addEventListener('scroll', updateScrollText, { passive: true });
    updateScrollText();

    // 4. MINIMAL ACCORDION
    const triggers = document.querySelectorAll('.acc-trigger');
    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const item = trigger.parentElement;
            const panel = trigger.nextElementSibling;
            const isActive = item.classList.contains('active');

            document.querySelectorAll('.acc-item').forEach(el => {
                el.classList.remove('active');
                el.querySelector('.acc-panel').style.maxHeight = null;
            });

            if (!isActive) {
                item.classList.add('active');
                panel.style.maxHeight = panel.scrollHeight + 'px';
            }
        });
    });

    // 5. DARK / LIGHT MODE TOGGLE
    const themeToggle = document.getElementById('theme-toggle');
    const themeText = document.getElementById('theme-text');

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeText.textContent = isDark ? '[LIGHT]' : '[DARK]';
    });

    // 6. IMPRESSUM & DATENSCHUTZ MODAL
    const legalModal = document.getElementById('legal-modal');
    const legalTitle = document.getElementById('legal-modal-title');
    const legalClose = document.getElementById('legal-modal-close');
    const legalButtons = document.querySelectorAll('.legal-btn');

    legalButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            legalTitle.textContent = btn.getAttribute('data-legal');
            legalModal.classList.add('open');
            legalModal.setAttribute('aria-hidden', 'false');
        });
    });

    const closeModal = () => {
        legalModal.classList.remove('open');
        legalModal.setAttribute('aria-hidden', 'true');
    };

    legalClose.addEventListener('click', closeModal);

    legalModal.addEventListener('click', (e) => {
        if (e.target === legalModal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && legalModal.classList.contains('open')) {
            closeModal();
        }
    });

    // 7. BACK TO TOP
    document.getElementById('back-to-top').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
