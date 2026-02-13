/**
 * Russia Facts Landing Page
 * Scroll animations and interactions
 */

(function() {
    'use strict';

    // ================================
    // Configuration
    // ================================
    const CONFIG = {
        observerThreshold: 0.2,
        observerRootMargin: '0px 0px -100px 0px',
        animationDuration: 800,
        staggerDelay: 100,
        parallaxStrength: 0.1
    };

    // ================================
    // DOM Elements
    // ================================
    const factCards = document.querySelectorAll('[data-animate]');
    const factImages = document.querySelectorAll('.fact-image');

    // ================================
    // Intersection Observer for Scroll Animations
    // ================================
    const observerOptions = {
        threshold: CONFIG.observerThreshold,
        rootMargin: CONFIG.observerRootMargin
    };

    // Main animation observer
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay based on index
                const delay = index * CONFIG.staggerDelay;

                setTimeout(() => {
                    entry.target.classList.add('animate-visible');
                }, delay);

                // Unobserve after animation triggers
                animationObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all fact cards
    factCards.forEach(card => animationObserver.observe(card));

    // ================================
    // Image Loading with Fade-in
    // ================================
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;

                if (img.complete) {
                    img.classList.add('loaded');
                } else {
                    img.addEventListener('load', () => {
                        img.classList.add('loaded');
                    });
                }

                imageObserver.unobserve(img);
            }
        });
    }, {
        threshold: 0.01,
        rootMargin: '50px'
    });

    factImages.forEach(img => imageObserver.observe(img));

    // ================================
    // Parallax Effect for Images
    // ================================
    let ticking = false;

    const handleParallax = () => {
        if (ticking) return;

        // Only apply parallax on larger screens
        if (window.innerWidth > 1024) {
            const scrolled = window.pageYOffset;

            factImages.forEach(img => {
                const parent = img.closest('.fact-card');
                if (!parent) return;

                const rect = parent.getBoundingClientRect();
                const windowHeight = window.innerHeight;

                // Check if element is in viewport
                if (rect.top < windowHeight && rect.bottom > 0) {
                    const yPos = (rect.top - windowHeight) * CONFIG.parallaxStrength;
                    img.style.transform = `scale(1.05) translateY(${yPos}px)`;
                }
            });
        }

        ticking = false;
    };

    // Debounced parallax handler
    const requestParallax = () => {
        requestAnimationFrame(handleParallax);
        ticking = true;
    };

    // ================================
    // Smooth Scroll Event Listeners
    // ================================
    let scrollTimeout;

    const onScroll = () => {
        // Debounce scroll events
        if (scrollTimeout) {
            scrollAnimationFrame.cancel();
        }

        scrollAnimationFrame = requestAnimationFrame(requestParallax);

        // Clear timeout
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            // Cleanup after scroll stops
        }, 150);
    };

    let scrollAnimationFrame;

    // Add passive event listener for better performance
    window.addEventListener('scroll', onScroll, { passive: true });

    // ================================
    // Orientation Change Handler (Mobile)
    // ================================
    let orientationTimeout;

    window.addEventListener('orientationchange', () => {
        clearTimeout(orientationTimeout);

        orientationTimeout = setTimeout(() => {
            // Re-check element states after orientation change
            factCards.forEach(card => {
                animationObserver.observe(card);
            });
        }, 100);
    });

    // ================================
    // Resize Handler
    // ================================
    let resizeTimeout;

    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);

        resizeTimeout = setTimeout(() => {
            // Recalculate parallax on resize
            if (window.innerWidth <= 1024) {
                // Remove parallax transformations on mobile
                factImages.forEach(img => {
                    img.style.transform = '';
                });
            }
        }, 250);
    }, { passive: true });

    // ================================
    // Reveal on Load
    // ================================
    window.addEventListener('DOMContentLoaded', () => {
        // Small delay to ensure smooth initial render
        setTimeout(() => {
            document.body.classList.add('loaded');
        }, 100);
    });

    // ================================
    // Progressive Loading for Performance
    // ================================
    const lazyLoadImages = () => {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');

        lazyImages.forEach(img => {
            if ('loading' in HTMLImageElement.prototype) {
                // Browser supports lazy loading natively
                return;
            }

            // Fallback for browsers that don't support lazy loading
            const imgObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        const src = img.getAttribute('data-src');

                        if (src) {
                            img.src = src;
                            img.removeAttribute('data-src');
                        }

                        imgObserver.unobserve(img);
                    }
                });
            });

            imgObserver.observe(img);
        });
    };

    // Initialize lazy loading
    lazyLoadImages();

    // ================================
    // Accessibility: Handle Reduced Motion Preference
    // ================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (prefersReducedMotion.matches) {
        // Skip animations for users who prefer reduced motion
        factCards.forEach(card => {
            card.classList.add('animate-visible');
        });
    }

    // Listen for changes in reduced motion preference
    prefersReducedMotion.addEventListener('change', (e) => {
        if (e.matches) {
            factCards.forEach(card => {
                card.classList.add('animate-visible');
            });
        } else {
            // Re-enable animations if preference changes
            factCards.forEach(card => {
                card.classList.remove('animate-visible');
                animationObserver.observe(card);
            });
        }
    });

    // ================================
    // Stagger Animation Enhancement
    // ================================
    const initializeStaggeredAnimations = () => {
        factCards.forEach((card, index) => {
            // Store index for staggered delays
            card.dataset.index = index;
        });
    };

    initializeStaggeredAnimations();

    // ================================
    // Smooth Scroll to Top on Button Click (if added later)
    // ================================
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Export functions for potential external use
    window.RussiaFacts = {
        scrollToTop,
        refreshAnimations: () => {
            factCards.forEach(card => {
                card.classList.remove('animate-visible');
                animationObserver.observe(card);
            });
        }
    };

    // ================================
    // Console Welcome Message
    // ================================
    console.log('%c🇷🇺 Russia Facts Landing Page', 'font-size: 20px; font-weight: bold; color: #c62828;');
    console.log('%cBuilt with modern web technologies', 'font-size: 12px; color: #8b949e;');

})();