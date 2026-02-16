// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Intersection Observer for scroll animations
    initScrollAnimations();

    // Add parallax effect to hero section
    initParallaxEffect();

    // Add stagger animation delays to fact sections
    addStaggerDelays();
});

/**
 * Initialize Intersection Observer for scroll animations
 */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Add a subtle animation to the content
                const content = entry.target.querySelector('.fact-content');
                if (content) {
                    content.style.animation = 'staggerFadeIn 0.8s ease-out';
                }
            }
        });
    }, observerOptions);

    // Observe all fact sections
    const factSections = document.querySelectorAll('.fact-section');
    factSections.forEach(section => {
        observer.observe(section);
    });
}

/**
 * Initialize parallax effect on hero section
 */
function initParallaxEffect() {
    const hero = document.querySelector('.hero');

    if (!hero) return;

    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.4;

        // Only apply parallax when hero is visible
        const heroRect = hero.getBoundingClientRect();
        const heroHeight = hero.offsetHeight;

        if (heroRect.bottom > 0 && heroRect.top < heroHeight) {
            hero.style.transform = `translateY(${rate * 0.3}px)`;
            hero.style.transition = 'none';
        }
    });

    // Smooth transition when not scrolling
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(function() {
            hero.style.transition = 'transform 0.5s ease-out';
        }, 100);
    });
}

/**
 * Add stagger animation delays to fact sections for sequential appearance
 */
function addStaggerDelays() {
    const factSections = document.querySelectorAll('.fact-section');

    factSections.forEach((section, index) => {
        // Add transition delay based on index
        section.style.transitionDelay = `${index * 0.1}s`;
    });
}

/**
 * Add hover effect to fact images for extra interactivity
 */
function addImageHoverEffects() {
    const imageWrappers = document.querySelectorAll('.fact-image-wrapper');

    imageWrappers.forEach(wrapper => {
        wrapper.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.03) translateY(-10px)';
        });

        wrapper.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
        });
    });
}

// Initialize image hover effects
document.addEventListener('DOMContentLoaded', addImageHoverEffects);

/**
 * Smooth scroll behavior for any internal links
 */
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

/**
 * Add a reveal animation when user hovers over fact sections
 */
function addSectionHoverEffects() {
    const factSections = document.querySelectorAll('.fact-section');

    factSections.forEach(section => {
        section.addEventListener('mouseenter', function() {
            this.style.background = this.classList.contains('even-section')
                ? '#f0f4ff'
                : '#fff9f9';
            this.style.transition = 'background 0.3s ease';
        });

        section.addEventListener('mouseleave', function() {
            this.style.background = '';
        });
    });
}

// Initialize section hover effects
document.addEventListener('DOMContentLoaded', addSectionHoverEffects);

/**
 * Counter animation for fact numbers (optional enhancement)
 */
function animateNumbers() {
    const numbers = document.querySelectorAll('.fact-number');

    numbers.forEach((number, index) => {
        const targetText = number.textContent;
        const targetValue = parseInt(targetText);

        if (isNaN(targetValue)) return;

        let current = 0;
        const increment = 1;
        const duration = 1000;
        const stepTime = duration / targetValue;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = setInterval(() => {
                        current += increment;
                        number.textContent = current.toString().padStart(2, '0');

                        if (current >= targetValue) {
                            number.textContent = targetText;
                            clearInterval(counter);
                        }
                    }, stepTime);

                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(number.parentElement);
    });
}

// Initialize number animations
document.addEventListener('DOMContentLoaded', animateNumbers);