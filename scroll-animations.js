document.addEventListener('DOMContentLoaded', () => {
    const revealItems = Array.from(document.querySelectorAll('.reveal'));
    if (revealItems.length === 0) {
        return;
    }

    const revealAll = () => {
        revealItems.forEach((item) => item.classList.add('is-visible'));
    };

    if (!('IntersectionObserver' in window)) {
        revealAll();
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            });
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -10% 0px'
        }
    );

    revealItems.forEach((item) => observer.observe(item));
});
