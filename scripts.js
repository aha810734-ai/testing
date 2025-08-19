// DOM Elements
const modal = document.getElementById('paymentModal');
const modalPlanName = document.getElementById('modalPlanName');
const modalPlanPrice = document.getElementById('modalPlanPrice');

// Pricing data
const pricingData = {
    basic: {
        name: 'Basic Panel',
        price: '$15/month',
        altPrice: '2500 PKR'
    },
    premium: {
        name: 'Premium Panel',
        price: '$25/month',
        altPrice: '3500 PKR'
    },
    brutal: {
        name: 'Brutal Panel',
        price: '$45/month'
    },
    hidden: {
        name: 'Hidden Panel',
        price: '$20/month or $50/lifetime'
    },
    emulator: {
        name: 'Emulator Bypass',
        price: '$15/month or $35/lifetime'
    }
};

// Smooth scroll to pricing section
function scrollToPricing() {
    document.getElementById('pricing').scrollIntoView({
        behavior: 'smooth'
    });
}

// Open modal with plan details
function openModal(plan) {
    const planData = pricingData[plan];
    if (planData) {
        modalPlanName.textContent = planData.name;
        modalPlanPrice.textContent = planData.price + (planData.altPrice ? ` (${planData.altPrice})` : '');
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close modal
function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target === modal) {
        closeModal();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.pricing-card, .review-card, .payment-card');
    animateElements.forEach(el => observer.observe(el));
});

// Parallax effect for hero section
let ticking = false;
function updateParallax() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero-bg');
    if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    }
    ticking = false;
}

function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
    }
}

window.addEventListener('scroll', requestTick);

// Cursor glow effect
document.addEventListener('mousemove', function(e) {
    const cursor = document.querySelector('.cursor-glow');
    if (!cursor) {
        const newCursor = document.createElement('div');
        newCursor.className = 'cursor-glow';
        newCursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: radial-gradient(circle, rgba(0, 212, 255, 0.3) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease;
        `;
        document.body.appendChild(newCursor);
    }
    
    const cursorElement = document.querySelector('.cursor-glow');
    if (cursorElement) {
        cursorElement.style.left = e.clientX - 10 + 'px';
        cursorElement.style.top = e.clientY - 10 + 'px';
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Focus management for modal
function trapFocus(element) {
    const focusableElements = element.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    lastElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastElement) {
                    firstElement.focus();
                    e.preventDefault();
                }
            }
        }
    });

    firstElement.focus();
}

// Enhanced modal functionality
const originalOpenModal = openModal;
openModal = function(plan) {
    originalOpenModal(plan);
    setTimeout(() => {
        trapFocus(modal);
    }, 100);
};

// Performance optimization: throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Apply throttling to scroll events
window.removeEventListener('scroll', requestTick);
window.addEventListener('scroll', throttle(requestTick, 16));

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab' && !e.shiftKey) {
        const focusableElements = document.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (document.activeElement === lastElement) {
            e.preventDefault();
            focusableElements[0].focus();
        }
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Add ARIA labels
    const buttons = document.querySelectorAll('.btn-buy');
    buttons.forEach((btn, index) => {
        btn.setAttribute('aria-label', `Buy ${btn.closest('.pricing-card').querySelector('h3').textContent}`);
    });

    // Add loading state management
    document.body.classList.add('loading');
    setTimeout(() => {
        document.body.classList.remove('loading');
    }, 100);
});
