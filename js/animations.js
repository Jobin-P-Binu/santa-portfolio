/**
 * SANTA CLAUS PORTFOLIO - ANIMATIONS JS
 * Handles scroll animations, counters, and other visual effects
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initCounters();
    initTypingEffect();
    initParallax();
});

/* 1. Scroll Animations (Intersection Observer) */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));
}

/* 2. Number Counters */
function initCounters() {
    const statsSection = document.querySelector('.stats-section');
    if (!statsSection) return;

    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            const counters = document.querySelectorAll('.stat-number');
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps

                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current).toLocaleString();
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target.toLocaleString() + (target > 1000000 ? '+' : '');
                    }
                };
                updateCounter();
            });
            observer.unobserve(statsSection);
        }
    }, { threshold: 0.5 });

    observer.observe(statsSection);
}

/* 3. Hero Typing Effect */
function initTypingEffect() {
    // This is handled via CSS in this version for simplicity, 
    // but we can add more complex JS typing here if needed.
    // Currently using CSS animation 'fadeUp' classes.
}

/* 4. Parallax Effect */
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroBg = document.querySelector('.hero-background');
        const heroContent = document.querySelector('.hero-content');

        if (heroBg && scrolled < window.innerHeight) {
            heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}


/* 5. Carousel Logic */
const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.carousel-btn.next');
const prevButton = document.querySelector('.carousel-btn.prev');
const dotsNav = document.querySelector('.carousel-nav');
const dots = Array.from(dotsNav.children);

const slideWidth = slides[0].getBoundingClientRect().width;

// Arrange slides next to one another
// slides.forEach((slide, index) => {
//     slide.style.left = slideWidth * index + 'px';
// }); 
// CSS Flexbox handles this, we just translate the track

let currentSlideIndex = 0;

function updateCarousel(index) {
    track.style.transform = `translateX(-${index * 100}%)`;

    // Update dots
    dots.forEach(d => d.classList.remove('current-slide'));
    dots[index].classList.add('current-slide');

    currentSlideIndex = index;
}

if (nextButton) {
    nextButton.addEventListener('click', () => {
        let nextIndex = currentSlideIndex + 1;
        if (nextIndex >= slides.length) nextIndex = 0;
        updateCarousel(nextIndex);
    });
}

if (prevButton) {
    prevButton.addEventListener('click', () => {
        let prevIndex = currentSlideIndex - 1;
        if (prevIndex < 0) prevIndex = slides.length - 1;
        updateCarousel(prevIndex);
    });
}

if (dotsNav) {
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            updateCarousel(index);
        });
    });
}
