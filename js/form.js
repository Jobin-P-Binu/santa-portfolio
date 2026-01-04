/**
 * SANTA CLAUS PORTFOLIO - FORM JS
 * Handles contact form validation and submission simulation
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
});

function handleFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerText;

    // Basic Validation
    const name = form.querySelector('#name').value;
    const email = form.querySelector('#email').value;
    const message = form.querySelector('#message').value;

    if (!name || !email || !message) {
        alert('Please fill in all fields so the Elves can process your request!');
        return;
    }

    if (!validateEmail(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    // Simulate Sending
    submitBtn.disabled = true;
    submitBtn.innerText = 'Sending to North Pole... 📨';

    setTimeout(() => {
        // Success State
        submitBtn.innerText = 'Sent Successfully! 🎄';
        submitBtn.style.backgroundColor = '#1B4332'; // Green

        // Show success animation/message
        showSuccessMessage();

        form.reset();

        // Reset button after delay
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerText = originalBtnText;
            submitBtn.style.backgroundColor = '';
        }, 3000);

    }, 1500);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showSuccessMessage() {
    // Create and append a success notification
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.innerHTML = `
        <div class="glass-card" style="padding: 20px; text-align: center; border: 2px solid #1B4332;">
            <div style="font-size: 3rem;">🎅</div>
            <h3>Ho Ho Ho!</h3>
            <p>Your message has been received by our elf dispatchers.</p>
        </div>
    `;

    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0.8);
        z-index: 3000;
        opacity: 0;
        transition: all 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Animate in
    requestAnimationFrame(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translate(-50%, -50%) scale(1)';
    });

    // Remove after delay
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}
