/**
 * Intersection Observer for Scroll Animations
 * Creates a "wow-effect" when elements come into viewport
 */

// Check if the browser supports Intersection Observer
const supportsIntersectionObserver = 'IntersectionObserver' in window;

// Function to initialize scroll animations
function initScrollAnimations() {
    // Get all fact sections
    const factSections = document.querySelectorAll('.fact');

    // Observer options for better control over when animations trigger
    const observerOptions = {
        root: null, // Use the viewport as the root
        rootMargin: '-100px 0px -100px 0px', // Trigger when element is 100px from viewport edge
        threshold: [0.1, 0.3, 0.5] // Trigger at 10%, 30%, and 50% visibility
    };

    // Create the Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Add the 'visible' class when element enters viewport
                entry.target.classList.add('visible');

                // Update data attribute for advanced animations
                const visibilityRatio = entry.intersectionRatio;
                entry.target.style.setProperty('--visibility', visibilityRatio);

                // Optionally unobserve after animation (comment out to keep re-triggering on scroll)
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe each fact section
    factSections.forEach((section, index) => {
        // Add staggered animation delay based on index
        section.style.setProperty('--animation-delay', `${index * 0.1}s`);
        observer.observe(section);
    });

    return observer;
}

// Parallax effect on hero background
function initParallaxEffect() {
    const heroBg = document.querySelector('.hero-bg');

    if (!heroBg) return;

    let ticking = false;

    requestAnimationFrame(function() {
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrollY = window.scrollY;
                    const heroHeight = document.querySelector('.hero').offsetHeight;

                    // Only apply parallax if we can see the hero
                    if (scrollY < heroHeight) {
                        const translateY = scrollY * 0.3;
                        heroBg.style.transform = `translateY(${translateY}px)`;
                    }

                    ticking = false;
                });

                ticking = true;
            }
        });
    });
}

// Smooth scroll for scroll indicator
function initSmoothScroll() {
    const scrollIndicator = document.querySelector('.scroll-indicator');

    if (!scrollIndicator) return;

    scrollIndicator.addEventListener('click', () => {
        const firstFact = document.querySelector('.fact');
        if (firstFact) {
            firstFact.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// Counter animation for fact numbers
function initCounterAnimation() {
    const factNumbers = document.querySelectorAll('.fact-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const targetNumber = parseInt(element.textContent, 10);

                // Create counting animation
                let current = 0;
                const increment = targetNumber / 30; // 30 frames for animation
                const duration = 1000; // 1 second
                const stepTime = duration / 30;

                const counter = setInterval(() => {
                    current += increment;
                    if (current >= targetNumber) {
                        element.textContent = targetNumber.toString().padStart(2, '0');
                        clearInterval(counter);
                    } else {
                        element.textContent = Math.floor(current).toString().padStart(2, '0');
                    }
                }, stepTime);

                counterObserver.unobserve(element);
            }
        });
    }, {
        threshold: 0.5
    });

    factNumbers.forEach((number) => {
        counterObserver.observe(number);
    });
}

// Progress indicator at the top of the page
function initScrollIndicator() {
    // Create progress bar element
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #e53935, #ffc107, #1e88e5);
        z-index: 9999;
        transition: width 0.1s ease-out;
        width: 0%;
    `;
    document.body.appendChild(progressBar);

    // Update progress on scroll
    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.body.scrollHeight - windowHeight;
        const scrolled = window.scrollY;
        const progress = (scrolled / documentHeight) * 100;
        progressBar.style.width = `${progress}%`;
    });
}

// Add reveal animations for images
function initImageReveal() {
    const images = document.querySelectorAll('.fact-image');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
            }
        });
    }, {
        threshold: 0.2
    });

    images.forEach((image) => {
        image.style.opacity = '0.6';
        image.style.transition = 'opacity 0.6s ease';
        imageObserver.observe(image);
    });
}

// Lazy enhancement - check for reduced motion preference
function checkReducedMotion() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        // Disable all animations by adding class to body
        document.body.classList.add('reduced-motion');

        // Make everything visible immediately
        const factSections = document.querySelectorAll('.fact');
        factSections.forEach(section => {
            section.classList.add('visible');
            section.style.opacity = '1';
            section.style.transform = 'none';
        });
    }

    return prefersReducedMotion;
}

// Initialize everything when DOM is ready
function init() {
    // Check for reduced motion preference first
    const reducedMotion = checkReducedMotion();

    if (!reducedMotion) {
        // Initialize scroll animations
        initScrollAnimations();

        // Initialize parallax effect
        initParallaxEffect();

        // Initialize counter animation
        initCounterAnimation();

        // Initialize image reveal
        initImageReveal();
    } else {
        // Still add the scroll progress bar for navigation
        initScrollIndicator();
    }

    // Initialize smooth scroll (always useful)
    initSmoothScroll();

    // Add scroll progress indicator
    if (!reducedMotion) {
        initScrollIndicator();
    }

    console.log('🎨 Russia Facts Landing Page initialized successfully!');
}

// Run initialization when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Re-initialize on resize for better responsiveness
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Any re-initialization logic can go here
        console.log('📱 Window resized');
    }, 250);
});