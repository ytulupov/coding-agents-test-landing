// Russia Facts Landing Page - Interactive Scripts

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initScrollAnimations();
    initParallaxEffect();
    initLazyLoading();
});

/**
 * Scroll Animations using Intersection Observer
 */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, parseInt(delay));

                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all fact cards
    const factCards = document.querySelectorAll('.fact-card');
    factCards.forEach(card => observer.observe(card));
}

/**
 * Parallax Effect for Hero Background
 */
function initParallaxEffect() {
    let ticking = false;

    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                const scrolled = window.pageYOffset;
                const heroOverlay = document.querySelector('.hero-overlay');
                const heroContent = document.querySelector('.hero-content');

                if (heroOverlay && scrolled < window.innerHeight) {
                    heroOverlay.style.transform = `translateY(${scrolled * 0.3}px)`;
                }

                if (heroContent && scrolled < window.innerHeight) {
                    heroContent.style.transform = `translateY(${scrolled * 0.2}px)`;
                    heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.8;
                }

                ticking = false;
            });
            ticking = true;
        }
    });
}

/**
 * Enhanced Lazy Loading for Images
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img');

    if ('loading' in HTMLImageElement.prototype) {
        // Native lazy loading is supported
        images.forEach(img => {
            img.loading = 'lazy';
        });
    } else {
        // Fallback: use Intersection Observer for older browsers
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '100px 0px'
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

/**
 * Smooth reveal animation on page load
 */
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

/**
 * Add subtle tilt effect on cards (optional enhancement)
 */
function initTiltEffect() {
    const cards = document.querySelectorAll('.fact-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// Initialize tilt effect for desktop devices only
if (window.innerWidth > 1024) {
    initTiltEffect();
}

/**
 * Debounce helper function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Handle window resize for tilt effect
 */
const handleResize = debounce(function() {
    if (window.innerWidth > 1024) {
        initTiltEffect();
    }
}, 250);

window.addEventListener('resize', handleResize);