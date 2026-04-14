// script.js - Vanilla JavaScript for Elegant Bites Restaurant Website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initMenuFilters();
    initFormValidation();
    initScrollAnimations();
    initStickyNav();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    navLinks.addEventListener('click', function(e) {
        if (e.target.tagName === 'A') {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });

    // Smooth scroll for navigation links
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
}

// Menu filtering functionality
function initMenuFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            menuItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    // Add fade-in animation
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Form validation functionality
function initFormValidation() {
    const form = document.getElementById('reservation-form');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value.trim();
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const guests = document.getElementById('guests').value;
        const phone = document.getElementById('phone').value.trim();

        // Validation
        let isValid = true;
        let errors = [];

        // Name validation
        if (name === '') {
            errors.push('Please enter your full name.');
            isValid = false;
        }

        // Date validation
        if (date === '') {
            errors.push('Please select a date.');
            isValid = false;
        } else {
            const selectedDate = new Date(date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) {
                errors.push('Please select a future date.');
                isValid = false;
            }
        }

        // Time validation
        if (time === '') {
            errors.push('Please select a time.');
            isValid = false;
        }

        // Guests validation
        if (guests === '') {
            errors.push('Please select the number of guests.');
            isValid = false;
        }

        // Phone validation
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (phone === '') {
            errors.push('Please enter your phone number.');
            isValid = false;
        } else if (!phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))) {
            errors.push('Please enter a valid phone number.');
            isValid = false;
        }

        // Display errors or success
        if (!isValid) {
            displayFormErrors(errors);
        } else {
            displayFormSuccess();
            form.reset();
        }
    });
}

function displayFormErrors(errors) {
    // Remove existing error messages
    const existingErrors = document.querySelector('.form-errors');
    if (existingErrors) {
        existingErrors.remove();
    }

    // Create error container
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-errors';
    errorDiv.style.cssText = `
        grid-column: 1 / -1;
        background-color: #ff6b6b;
        color: white;
        padding: 1rem;
        border-radius: 5px;
        margin-bottom: 1rem;
    `;

    // Add error messages
    errors.forEach(error => {
        const p = document.createElement('p');
        p.textContent = error;
        p.style.marginBottom = '0.5rem';
        errorDiv.appendChild(p);
    });

    // Insert before submit button
    const submitBtn = document.querySelector('#reservation-form button[type="submit"]');
    submitBtn.parentNode.insertBefore(errorDiv, submitBtn);
}

function displayFormSuccess() {
    // Remove existing messages
    const existingErrors = document.querySelector('.form-errors');
    const existingSuccess = document.querySelector('.form-success');
    if (existingErrors) existingErrors.remove();
    if (existingSuccess) existingSuccess.remove();

    // Create success message
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success';
    successDiv.textContent = 'Thank you! Your reservation request has been submitted. We will contact you shortly to confirm.';
    successDiv.style.cssText = `
        grid-column: 1 / -1;
        background-color: #51cf66;
        color: white;
        padding: 1rem;
        border-radius: 5px;
        margin-bottom: 1rem;
        text-align: center;
    `;

    // Insert before submit button
    const submitBtn = document.querySelector('#reservation-form button[type="submit"]');
    submitBtn.parentNode.insertBefore(successDiv, submitBtn);

    // Remove success message after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Observe menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        observer.observe(item);
    });

    // Observe stats
    document.querySelectorAll('.stat').forEach(stat => {
        observer.observe(stat);
    });
}

// Sticky navigation
function initStickyNav() {
    const navbar = document.getElementById('navbar');
    const hero = document.querySelector('.hero');

    window.addEventListener('scroll', function() {
        const heroBottom = hero.offsetTop + hero.offsetHeight;

        if (window.pageYOffset > heroBottom - 80) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }
    });
}

// Utility functions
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