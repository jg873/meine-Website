document.addEventListener('DOMContentLoaded', () => {
    
    // 1. HORIZONTALER SWIPE VON SLIDE 1 (ZITAT) ZU SLIDE 2 (JAKOB GASTELL) + NAVBAR EINBLENDEN
    const hWrapper = document.querySelector('.horizontal-scroll-wrapper');
    const hTrack = document.getElementById('horizontal-track');
    const navbar = document.getElementById('main-navbar');

    const handleHorizontalScroll = () => {
        if (!hWrapper || !hTrack) return;

        const rect = hWrapper.getBoundingClientRect();
        const scrollableDistance = hWrapper.offsetHeight - window.innerHeight;
        
        // Fortschritt zwischen 0 (Slide 1) und 1 (Slide 2)
        let progress = -rect.top / scrollableDistance;
        progress = Math.max(0, Math.min(1, progress)); 

        // Verschiebt die 200vw breite Spur um maximal -100vw nach links (Slide 2 kommt von rechts)
        const translateX = -progress * 100;
        hTrack.style.transform = `translate3d(${translateX}vw, 0, 0)`;

        // Navigationsleiste einblenden, sobald Slide 2 abgeschlossen ist und man nach unten scrollt
        if (rect.bottom <= window.innerHeight * 0.85) {
            navbar.classList.add('visible');
            navbar.setAttribute('aria-hidden', 'false');
        } else {
            navbar.classList.remove('visible');
            navbar.setAttribute('aria-hidden', 'true');
        }
    };

    window.addEventListener('scroll', handleHorizontalScroll, { passive: true });
    window.addEventListener('resize', handleHorizontalScroll);
    handleHorizontalScroll();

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
