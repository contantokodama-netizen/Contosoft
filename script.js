document.addEventListener('DOMContentLoaded', () => {
    /* ── Reveal on Scroll ─────────────────────── */
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    observer.unobserve(e.target);
                }
            });
        },
        { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    /* ── Accordions ───────────────────────────── */
    document.querySelectorAll('.accordion-header').forEach((btn) => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.accordion-item');
            const body = item.querySelector('.accordion-body');
            const isOpen = item.classList.contains('open');

            // Close all
            document.querySelectorAll('.accordion-item.open').forEach((openItem) => {
                openItem.classList.remove('open');
                openItem.querySelector('.accordion-body').style.maxHeight = '0';
            });

            // Toggle clicked
            if (!isOpen) {
                item.classList.add('open');
                body.style.maxHeight = body.scrollHeight + 'px';
            }
        });
    });
});
