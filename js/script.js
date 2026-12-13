document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Scroll Reveal Animation (inkl. Editorial Headlines)
    const revealEls = document.querySelectorAll('.reveal, .headline-reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealEls.forEach(el => observer.observe(el));

    // 2. Scroll-Text-Animation: Wort-für-Wort-Aufhellen beim Scrollen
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
            
            // Startet wenn der Text im unteren Bildschirmbereich erscheint, endet im oberen Drittel
            const start = windowHeight * 0.85;
            const end = windowHeight * 0.25;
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
    updateScrollText(); // Direkt beim Laden einmal ausführen

    // 3. Minimal Accordion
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

    // 4. Dark / Light Mode Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const themeText = document.getElementById('theme-text');

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeText.textContent = isDark ? '[LIGHT]' : '[DARK]';
    });

    // 5. Impressum & Datenschutz Modal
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

    // 6. Back to Top
    document.getElementById('back-to-top').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
