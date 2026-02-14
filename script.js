// Russia Facts Landing Page - Scroll Animations

document.addEventListener('DOMContentLoaded', function() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3 // Trigger when 30% of element is visible
    };

    // Create the observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once visible (remove comment if desired)
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all fact sections
    const factSections = document.querySelectorAll('.fact-section');
    factSections.forEach(section => {
        observer.observe(section);
    });

    // Optional: Parallax effect on hero background
    const hero = document.querySelector('.hero');
    let ticking = false;

    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                const scrolled = window.pageYOffset;
                if (hero && scrolled < window.innerHeight) {
                    hero.style.backgroundPosition = `50% ${scrolled * 0.5}px`;
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    // Smooth scroll for internal links (if any added later)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Log initialization
    console.log('Russia Facts Landing Page initialized successfully!');
    console.log(`Found ${factSections.length} fact sections to animate.`);
});