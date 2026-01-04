/**
 * SANTA CLAUS PORTFOLIO - MAIN JS
 * Core functionality: Navigation, Modal, and Snowfall
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initModals();
    initSnowfall();
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                const navMenu = document.querySelector('.nav-menu');
                const hamburger = document.querySelector('.hamburger');
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    hamburger.classList.toggle('active'); // Animate hamburger back
                    hamburger.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });
});

/* Navigation */
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navbar = document.querySelector('.navbar');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            const isExpanded = hamburger.classList.contains('active');
            hamburger.setAttribute('aria-expanded', isExpanded);
        });
    }

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}


/* Modal System */
function initModals() {
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.modal-close');

    // Close on X click
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.modal').classList.remove('active');
        });
    });

    // Close on outside click
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
}

// Global function to open modal (called from HTML)
window.openModal = function(id) {
    // For demo purposes, we usually just open the one modal template and populate it
    // But here we can select by specific ID if implemented
    const modalId = 'modal-' + id; 
    let modal = document.getElementById(modalId);
    
    // Fallback for demo if specific ID doesn't exist
    if (!modal) modal = document.querySelector('.modal');
    
    if (modal) {
        modal.classList.add('active');
    }
};

/* Simple Snowfall Effect */
function initSnowfall() {
    const container = document.getElementById('snow-container');
    if (!container) return;

    const snowflakeCount = 50;
    
    // CSS based snowfall is better for performance, but we inject elements here
    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.innerHTML = '❄';
        
        // Randomize
        const left = Math.random() * 100;
        const animDuration = 5 + Math.random() * 10;
        const size = 0.5 + Math.random() * 1;
        const opacity = 0.3 + Math.random() * 0.7;
        
        snowflake.style.cssText = `
            position: fixed;
            top: -5vh;
            left: ${left}vw;
            font-size: ${size}rem;
            color: white;
            opacity: ${opacity};
            pointer-events: none;
            z-index: 1001; /* On top of everything */
            animation: snowfall ${animDuration}s linear infinite;
            animation-delay: -${Math.random() * 10}s;
        `;
        
        container.appendChild(snowflake);
    }
}
