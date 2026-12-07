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

    // 4. Floating Project Preview on Hover
    const previewBox = document.getElementById('floating-preview');
    const previewTitle = document.getElementById('preview-title');
    const projectRows = document.querySelectorAll('.project-row');

    projectRows.forEach(row => {
        row.addEventListener('mouseenter', () => {
            previewTitle.textContent = row.getAttribute('data-preview');
            previewBox.classList.add('visible');
        });

        row.addEventListener('mousemove', (e) => {
            previewBox.style.left = (e.clientX + 140) + 'px';
            previewBox.style.top = (e.clientY - 20) + 'px';
        });

        row.addEventListener('mouseleave', () => {
            previewBox.classList.remove('visible');
        });
    });

    // 5. Back to Top
    document.getElementById('back-to-top').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
