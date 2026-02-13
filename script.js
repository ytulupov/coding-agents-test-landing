// ============================================
// Russia Facts Landing Page - JavaScript
// Scroll animations with Intersection Observer
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Get all fact cards
    const factCards = document.querySelectorAll('.fact-card');
    
    // ============================================
    // Intersection Observer Setup
    // ============================================
    const observerOptions = {
        root: null, // Use viewport as root
        rootMargin: '0px 0px -100px 0px', // Trigger when element is 100px from bottom
        threshold: 0.15 // Trigger when 15% of element is visible
    };
    
    // Create the intersection observer
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry, index) {
            if (entry.isIntersecting) {
                // Calculate the index of this card
                const cardIndex = Array.from(factCards).indexOf(entry.target);
                
                // Add staggered delay based on card position
                // Each card appears slightly after the previous one
                const delay = cardIndex * 150;
                
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                
                // Stop observing once visible (optional - comment out if you want re-animation on scroll up)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Start observing all fact cards
    factCards.forEach(function(card) {
        observer.observe(card);
    });
    
    // ============================================
    // Parallax Effect for Hero Section
    // ============================================
    const hero = document.querySelector('.hero');
    
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.4;
            
            // Only apply parallax when hero is still visible
            if (scrolled < window.innerHeight) {
                hero.style.backgroundPositionY = (scrolled * parallaxSpeed) + 'px';
            }
        });
    }
    
    // ============================================
    // Scroll Progress Indicator (Bonus)
    // ============================================
    let scrollProgressBar;
    
    function createScrollProgressBar() {
        // Check if progress bar already exists
        if (document.querySelector('.scroll-progress')) {
            return;
        }
        
        scrollProgressBar = document.createElement('div');
        scrollProgressBar.classList.add('scroll-progress');
        scrollProgressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 4px;
            background: linear-gradient(90deg, #ff6b6b, #1a237e);
            z-index: 9999;
            transition: width 0.1s ease-out;
            box-shadow: 0 2px 10px rgba(255, 107, 107, 0.4);
        `;
        
        document.body.appendChild(scrollProgressBar);
    }
    
    function updateScrollProgress() {
        const scrollTop = window.pageYOffset;
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / documentHeight) * 100;
        
        if (scrollProgressBar) {
            scrollProgressBar.style.width = scrollPercent + '%';
        }
    }
    
    // Create and update scroll progress bar
    createScrollProgressBar();
    window.addEventListener('scroll', updateScrollProgress);
    
    // ============================================
    // Smooth Scroll for Internal Links (if any)
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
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
    
    // ============================================
    // Add subtle tilt effect to fact cards on desktop
    // ============================================
    if (window.innerWidth > 768) {
        factCards.forEach(function(card) {
            card.addEventListener('mousemove', function(e) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 30;
                const rotateY = (centerX - x) / 30;
                
                card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-8px)';
            });
            
            card.addEventListener('mouseleave', function() {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }
    
    // ============================================
    // Image Lazy Loading Enhancement
    // ============================================
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    images.forEach(function(img) {
        img.addEventListener('load', function() {
            this.style.transition = 'opacity 0.5s ease';
            this.style.opacity = '1';
        });
        
        // Add initial opacity for fade-in effect
        img.style.opacity = '0';
    });
    
    console.log('Russia Facts Landing Page initialized successfully! 🇷🇺');
});

// ============================================
// Reveal elements on page load
// ============================================
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});
