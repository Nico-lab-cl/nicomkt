document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');

    // Navbar Scroll Effect (Glassmorphism)
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('glass-nav', 'py-4');
            navbar.classList.remove('py-6');
        } else {
            navbar.classList.remove('glass-nav', 'py-4');
            navbar.classList.add('py-6');
        }
    };

    window.addEventListener('scroll', handleScroll);

    // Initial check in case of refresh
    handleScroll();

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Close mobile menu if we had one (optional expansion)
            }
        });
    });

    // Intersection Observer for Fade-up Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-up');
    animatedElements.forEach(el => observer.observe(el));
});
