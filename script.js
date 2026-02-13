/**
 * Russia Landing Page - Interactive Features
 * Scroll animations, parallax effects, and visual enhancements
 */

(function() {
    'use strict';

    // ========================================
    // Configuration
    // ========================================
    const CONFIG = {
        observerThreshold: 0.15,
        observerRootMargin: '0px 0px -100px 0px',
        scrollDebounceDelay: 100,
        backToTopThreshold: 300,
        parallaxEnabled: window.matchMedia('(prefers-reduced-motion: reduce)').matches === false
    };

    // ========================================
    // DOM Elements
    // ========================================
    const elements = {
        progressLine: document.getElementById('progressLine'),
        backToTop: document.getElementById('backToTop'),
        fadeElements: document.querySelectorAll('.fade-in'),
        factImages: document.querySelectorAll('.fact-image'),
        yearSpan: document.getElementById('year'),
        heroSection: document.querySelector('.hero-section')
    };

    // ========================================
    // Utility Functions
    // ========================================

    /**
     * Debounce function to limit execution rate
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
     * Check if element is in viewport
     */
    function isElementInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.bottom >= 0
        );
    }

    /**
     * Clamp a number between min and max values
     */
    function clamp(number, min, max) {
        return Math.min(Math.max(number, min), max);
    }

    // ========================================
    // Scroll Progress Indicator
    // ========================================
    function updateScrollProgress() {
        if (!elements.progressLine) return;

        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;

        elements.progressLine.style.width = `${Math.min(scrollPercent, 100)}%`;
    }

    // ========================================
    // Back to Top Button
    // ========================================
    function updateBackToTopVisibility() {
        if (!elements.backToTop) return;

        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > CONFIG.backToTopThreshold) {
            elements.backToTop.classList.add('visible');
        } else {
            elements.backToTop.classList.remove('visible');
        }
    }

    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // ========================================
    // Intersection Observer for Fade-in Animations
    // ========================================
    function initFadeObserver() {
        if (!('IntersectionObserver' in window)) {
            // Fallback for browsers without IntersectionObserver
            elements.fadeElements.forEach(element => {
                element.classList.add('visible');
            });
            return;
        }

        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Stop observing once animated
                    fadeObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: CONFIG.observerThreshold,
            rootMargin: CONFIG.observerRootMargin
        });

        elements.fadeElements.forEach(element => {
            fadeObserver.observe(element);
        });
    }

    // ========================================
    // Parallax Effect for Images
    // ========================================
    function applyParallax() {
        if (!CONFIG.parallaxEnabled) return;

        elements.factImages.forEach(image => {
            const section = image.closest('.fact-section');
            if (!section) return;

            const parallaxSpeed = parseFloat(section.dataset.parallax) || 0.5;
            const rect = section.getBoundingClientRect();
            const sectionHeight = section.offsetHeight;

            // Only animate if section is in viewport
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const offset = (window.innerHeight - rect.top) * parallaxSpeed * 0.1;
                const clampedOffset = clamp(offset, 0, 30);
                image.style.transform = `translateY(${clampedOffset}px) scale(1.05)`;
            }
        });
    }

    // ========================================
    // Lazy Loading for Images
    // ========================================
    function initLazyLoading() {
        if ('loading' in HTMLImageElement.prototype) {
            // Native lazy loading is supported
            return;
        }

        // Fallback: Intersection Observer based lazy loading
        const lazyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        lazyObserver.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            lazyObserver.observe(img);
        });
    }

    // ========================================
    // Set Current Year in Footer
    // ========================================
    function setCurrentYear() {
        if (elements.yearSpan) {
            elements.yearSpan.textContent = new Date().getFullYear();
        }
    }

    // ========================================
    // Parallax Effect for Hero Background
    // ========================================
    function animateHeroBackground() {
        if (!elements.heroSection || !CONFIG.parallaxEnabled) return;

        const scrollTop = window.pageYOffset;
        const heroHeight = elements.heroSection.offsetHeight;

        if (scrollTop < heroHeight) {
            const yPos = scrollTop * 0.3;
            elements.heroSection.style.backgroundPositionY = `${yPos}px`;
        }
    }

    // ========================================
    // Smooth Reveal on Page Load
    // ========================================
    function initPageLoadAnimations() {
        // Add a small delay to ensure everything is ready
        setTimeout(() => {
            document.body.classList.add('loaded');
        }, 100);
    }

    // ========================================
    // Event Listeners
    // ========================================
    function initEventListeners() {
        const debouncedScroll = debounce(() => {
            updateScrollProgress();
            updateBackToTopVisibility();
            animateHeroBackground();
            applyParallax();
        }, CONFIG.scrollDebounceDelay);

        window.addEventListener('scroll', debouncedScroll, { passive: true });
        window.addEventListener('resize', debounce(() => {
            applyParallax();
        }, CONFIG.scrollDebounceDelay));

        if (elements.backToTop) {
            elements.backToTop.addEventListener('click', scrollToTop);
        }

        // Initial calls
        updateScrollProgress();
        updateBackToTopVisibility();
    }

    // ========================================
    // Initialize Everything
    // ========================================
    function init() {
        setCurrentYear();
        initPageLoadAnimations();
        initFadeObserver();
        initLazyLoading();
        initEventListeners();
        applyParallax();

        console.log('Russia Landing Page initialized successfully');
    }

    // Run initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Expose some functions globally for debugging (optional)
    window.landingPage = {
        updateScrollProgress,
        scrollToTop,
        applyParallax
    };
})();