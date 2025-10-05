// Initialize EmailJS
document.addEventListener('DOMContentLoaded', () => {
    // Initialize EmailJS with your public key
    emailjs.init("CTyckwV3sTJM02ilU");
    
    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Initialize scroll animations
    initScrollAnimations();
});

// Navigation scroll effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navigation');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Mobile menu toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.querySelector('.menu-icon');
    const closeIcon = document.querySelector('.close-icon');
    const menuBtn = document.getElementById('mobileMenuBtn');
    
    const isHidden = mobileMenu.classList.toggle('hidden');
    menuIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
    
    // Update aria-expanded for accessibility
    menuBtn.setAttribute('aria-expanded', !isHidden);
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        
        // Close mobile menu if open
        const mobileMenu = document.getElementById('mobileMenu');
        const menuIcon = document.querySelector('.menu-icon');
        const closeIcon = document.querySelector('.close-icon');
        
        if (!mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        }
    }
}

// Form submission with EmailJS
function handleSubmit(event) {
    event.preventDefault();
    
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const buttonText = document.getElementById('buttonText');
    const formData = new FormData(form);
    
    const userName = formData.get('name');
    const userEmail = formData.get('email');
    const message = formData.get('message');
    
    // Validate form fields
    if (!userName) {
        alert("Please enter your name.");
        return;
    }
    
    if (!userEmail) {
        alert("Please enter your email address.");
        return;
    }
    
    if (!message) {
        alert("Please enter a message.");
        return;
    }
    
    // Disable button and show loading state
    submitBtn.disabled = true;
    buttonText.textContent = 'Sending...';
    
    // Send email using EmailJS
    emailjs.send("service_tinpl7d", "template_n93c3yu", {
        user_name: userName,
        user_email: userEmail,
        message: message
    })
    .then(function (response) {
        // Show success toast
        showToast(`Thanks, ${userName}! Your message has been sent.`);
        console.log("SUCCESS!", response.status, response.text);
        
        // Reset form
        form.reset();
        
        // Re-enable button
        submitBtn.disabled = false;
        buttonText.textContent = 'Send Message';
    }, function (error) {
        // Show error message
        alert("Failed to send email. Please try again later.");
        console.error("FAILED...", error);
        
        // Re-enable button
        submitBtn.disabled = false;
        buttonText.textContent = 'Send Message';
    });
}

// Toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    
    // Hide toast after 3 seconds
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Initialize scroll animations
function initScrollAnimations() {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (event) => {
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    
    if (!mobileMenu.classList.contains('hidden') && 
        !mobileMenu.contains(event.target) && 
        !mobileMenuBtn.contains(event.target)) {
        
        mobileMenu.classList.add('hidden');
        document.querySelector('.menu-icon').classList.remove('hidden');
        document.querySelector('.close-icon').classList.add('hidden');
    }
});
