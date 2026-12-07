document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Scroll Reveal Animation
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

    // 2. Minimal Accordion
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

    // 3. Dark / Light Mode Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const themeText = document.getElementById('theme-text');

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeText.textContent = isDark ? '[LIGHT]' : '[DARK]';
    });

    // 4. Impressum & Datenschutz Modal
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

    // 5. Back to Top
    document.getElementById('back-to-top').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
