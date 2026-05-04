// DOM Elements
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('nav-menu');
const hamburger = document.getElementById('hamburger');
const bookingForm = document.getElementById('booking-form');
const contactForm = document.getElementById('contact-form');

// State Management
let currentStep = 1;
let bookingData = {
    serviceType: '',
    bedrooms: 0,
    bathrooms: 0,
    frequency: 'one-time',
    specialRequests: '',
    bookingDate: '',
    bookingTime: '',
    address: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    contactMethod: 'email'
};

// Pricing Structure (KSH - Kenyan Shillings)
const pricing = {
    'residential-regular': { base: 18000, bedroom: 3000, bathroom: 3750 },
    'residential-deep': { base: 30000, bedroom: 4500, bathroom: 5250 },
    'residential-move': { base: 37500, bedroom: 5250, bathroom: 6000 },
    'commercial-office': { base: 30000, bedroom: 0, bathroom: 0 },
    'commercial-retail': { base: 37500, bedroom: 0, bathroom: 0 },
    'specialized-carpet': { base: 12000, bedroom: 0, bathroom: 0 },
    'specialized-window': { base: 15000, bedroom: 0, bathroom: 0 }
};

// Frequency Multipliers
const frequencyMultipliers = {
    'one-time': 1,
    'weekly': 0.85,
    'bi-weekly': 0.90,
    'monthly': 0.95
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeBooking();
    initializeContact();
    setMinDate();
    initializeScrollEffects();
});

// Navigation
function initializeNavigation() {
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80; // Account for fixed navbar
                const targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Effects
function initializeScrollEffects() {
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Navbar background on scroll
        if (currentScroll > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe service cards, staff members, and testimonials
    document.querySelectorAll('.service-card, .staff-member, .testimonial-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Booking System
function initializeBooking() {
    // Service type change
    const serviceTypeSelect = document.getElementById('service-type');
    serviceTypeSelect.addEventListener('change', updatePriceEstimate);

    // Bedrooms and bathrooms
    const bedroomsInput = document.getElementById('bedrooms');
    const bathroomsInput = document.getElementById('bathrooms');
    bedroomsInput.addEventListener('input', updatePriceEstimate);
    bathroomsInput.addEventListener('input', updatePriceEstimate);

    // Frequency change
    const frequencySelect = document.getElementById('frequency');
    frequencySelect.addEventListener('change', updatePriceEstimate);

    // Time slot selection
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.addEventListener('click', function() {
            document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
            this.classList.add('selected');
            bookingData.bookingTime = this.dataset.time;
        });
    });

    // Form submission
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        submitBooking();
    });

    // Date validation
    const dateInput = document.getElementById('booking-date');
    dateInput.addEventListener('change', function() {
        validateDate(this.value);
    });
}

// Set minimum date for booking
function setMinDate() {
    const dateInput = document.getElementById('booking-date');
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.min = tomorrow.toISOString().split('T')[0];
}

// Validate booking date
function validateDate(dateString) {
    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate <= today) {
        showMessage('Please select a future date for booking.', 'error');
        document.getElementById('booking-date').value = '';
        return false;
    }
    
    // Check if it's a weekend (might have different pricing/availability)
    const dayOfWeek = selectedDate.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
        showMessage('Weekend bookings may have limited availability. We\'ll confirm your preferred time.', 'info');
    }
    
    return true;
}

// Update price estimate
function updatePriceEstimate() {
    const serviceType = document.getElementById('service-type').value;
    const bedrooms = parseInt(document.getElementById('bedrooms').value) || 0;
    const bathrooms = parseInt(document.getElementById('bathrooms').value) || 0;
    const frequency = document.getElementById('frequency').value;

    if (!serviceType) {
        document.getElementById('price-estimate').textContent = '$0';
        return;
    }

    const priceData = pricing[serviceType];
    if (!priceData) return;

    let basePrice = priceData.base;
    let totalPrice = basePrice;

    // Add bedroom pricing
    if (priceData.bedroom > 0 && bedrooms > 0) {
        totalPrice += (bedrooms * priceData.bedroom);
    }

    // Add bathroom pricing
    if (priceData.bathroom > 0 && bathrooms > 0) {
        totalPrice += (bathrooms * priceData.bathroom);
    }

    // Apply frequency discount
    const multiplier = frequencyMultipliers[frequency] || 1;
    totalPrice = totalPrice * multiplier;

    // Round to nearest 5
    totalPrice = Math.round(totalPrice / 5) * 5;

    document.getElementById('price-estimate').textContent = `KSH ${totalPrice.toLocaleString()}`;
}

// Navigation between booking steps
function nextStep(step) {
    if (!validateCurrentStep()) {
        return;
    }

    // Save current step data
    saveBookingData();

    // Hide current step
    document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
    
    // Show next step
    document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
    
    // Update progress indicators
    document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.remove('active');
    document.querySelector(`.progress-step[data-step="${step}"]`).classList.add('active');
    
    currentStep = step;

    // Update summary if on final step
    if (step === 3) {
        updateBookingSummary();
    }

    // Scroll to top of booking form
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function prevStep(step) {
    // Hide current step
    document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
    
    // Show previous step
    document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
    
    // Update progress indicators
    document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.remove('active');
    document.querySelector(`.progress-step[data-step="${step}"]`).classList.add('active');
    
    currentStep = step;

    // Scroll to top of booking form
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Validate current step
function validateCurrentStep() {
    if (currentStep === 1) {
        const serviceType = document.getElementById('service-type').value;
        
        if (!serviceType) {
            showMessage('Please select a service type.', 'error');
            return false;
        }
    } else if (currentStep === 2) {
        const bookingDate = document.getElementById('booking-date').value;
        const selectedTime = document.querySelector('.time-slot.selected');
        const address = document.getElementById('address').value;
        
        if (!bookingDate) {
            showMessage('Please select a booking date.', 'error');
            return false;
        }
        
        if (!selectedTime) {
            showMessage('Please select a time slot.', 'error');
            return false;
        }
        
        if (!address) {
            showMessage('Please enter your service address.', 'error');
            return false;
        }
    }
    
    return true;
}

// Save booking data
function saveBookingData() {
    if (currentStep === 1) {
        bookingData.serviceType = document.getElementById('service-type').value;
        bookingData.bedrooms = document.getElementById('bedrooms').value;
        bookingData.bathrooms = document.getElementById('bathrooms').value;
        bookingData.frequency = document.getElementById('frequency').value;
        bookingData.specialRequests = document.getElementById('special-requests').value;
    } else if (currentStep === 2) {
        bookingData.bookingDate = document.getElementById('booking-date').value;
        bookingData.bookingTime = document.querySelector('.time-slot.selected')?.dataset.time || '';
        bookingData.address = document.getElementById('address').value;
    }
}

// Update booking summary
function updateBookingSummary() {
    const summaryContent = document.getElementById('summary-content');
    
    const serviceTypeText = document.getElementById('service-type').options[document.getElementById('service-type').selectedIndex].text;
    const frequencyText = document.getElementById('frequency').options[document.getElementById('frequency').selectedIndex].text;
    const dateObj = new Date(bookingData.bookingDate);
    const formattedDate = dateObj.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    
    summaryContent.innerHTML = `
        <div class="summary-item">
            <strong>Service:</strong> ${serviceTypeText}
        </div>
        ${bookingData.bedrooms ? `<div class="summary-item"><strong>Bedrooms:</strong> ${bookingData.bedrooms}</div>` : ''}
        ${bookingData.bathrooms ? `<div class="summary-item"><strong>Bathrooms:</strong> ${bookingData.bathrooms}</div>` : ''}
        <div class="summary-item">
            <strong>Frequency:</strong> ${frequencyText}
        </div>
        <div class="summary-item">
            <strong>Date:</strong> ${formattedDate}
        </div>
        <div class="summary-item">
            <strong>Time:</strong> ${formatTime(bookingData.bookingTime)}
        </div>
        <div class="summary-item">
            <strong>Address:</strong> ${bookingData.address}
        </div>
        ${bookingData.specialRequests ? `<div class="summary-item"><strong>Special Requests:</strong> ${bookingData.specialRequests}</div>` : ''}
        <div class="summary-item">
            <strong>Estimated Price:</strong> ${document.getElementById('price-estimate').textContent}
        </div>
    `;
}

// Format time
function formatTime(time) {
    if (!time) return 'Not selected';
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
}

// Submit booking
function submitBooking() {
    // Save final form data
    bookingData.firstName = document.getElementById('first-name').value;
    bookingData.lastName = document.getElementById('last-name').value;
    bookingData.email = document.getElementById('email').value;
    bookingData.phone = document.getElementById('phone').value;
    bookingData.contactMethod = document.getElementById('contact-method').value;

    // Validate final step
    if (!bookingData.firstName || !bookingData.lastName || !bookingData.email || !bookingData.phone) {
        showMessage('Please fill in all required contact information.', 'error');
        return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(bookingData.email)) {
        showMessage('Please enter a valid email address.', 'error');
        return;
    }

    // Validate phone
    const phoneRegex = /^[\d\s\-\(\)]+$/;
    if (!phoneRegex.test(bookingData.phone) || bookingData.phone.length < 10) {
        showMessage('Please enter a valid phone number.', 'error');
        return;
    }

    // Simulate booking submission
    const submitBtn = bookingForm.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Processing...';
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Success
        showMessage('Booking confirmed! We\'ll send you a confirmation email shortly.', 'success');
        
        // Reset form
        bookingForm.reset();
        currentStep = 1;
        document.querySelectorAll('.form-step').forEach(step => step.classList.remove('active'));
        document.querySelector('.form-step[data-step="1"]').classList.add('active');
        document.querySelectorAll('.progress-step').forEach(step => step.classList.remove('active'));
        document.querySelector('.progress-step[data-step="1"]').classList.add('active');
        document.querySelectorAll('.time-slot').forEach(slot => slot.classList.remove('selected'));
        
        // Reset booking data
        bookingData = {
            serviceType: '',
            bedrooms: 0,
            bathrooms: 0,
            frequency: 'one-time',
            specialRequests: '',
            bookingDate: '',
            bookingTime: '',
            address: '',
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            contactMethod: 'email'
        };
        
        // Reset price estimate
        document.getElementById('price-estimate').textContent = '$0';
        
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // In a real application, you would send this data to your server
        console.log('Booking submitted:', bookingData);
    }, 2000);
}

// Contact Form
function initializeContact() {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        submitContact();
    });
}

function submitContact() {
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Validate
    if (!data.name || !data.email || !data.message) {
        showMessage('Please fill in all required fields.', 'error');
        return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showMessage('Please enter a valid email address.', 'error');
        return;
    }

    // Simulate submission
    const submitBtn = contactForm.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
        showMessage('Message sent successfully! We\'ll get back to you within 24 hours.', 'success');
        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        console.log('Contact form submitted:', data);
    }, 1500);
}


// Service Selection
function selectService(serviceType) {
    // Scroll to booking section
    scrollToBooking();
    
    // Pre-select the service type
    setTimeout(() => {
        const serviceSelect = document.getElementById('service-type');
        
        // Map service types to select options
        const serviceMapping = {
            'residential': 'residential-regular',
            'commercial': 'commercial-office',
            'specialized': 'specialized-carpet'
        };
        
        const mappedService = serviceMapping[serviceType];
        if (mappedService) {
            serviceSelect.value = mappedService;
            updatePriceEstimate();
        }
    }, 500);
}

// Scroll Functions
function scrollToBooking() {
    const bookingSection = document.getElementById('booking');
    bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function scrollToServices() {
    const servicesSection = document.getElementById('services');
    servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}


// Show messages
function showMessage(message, type = 'info') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message-toast');
    existingMessages.forEach(msg => msg.remove());

    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `message-toast message-${type}`;
    messageEl.innerHTML = `
        <div class="message-content">
            <i class="fas ${getMessageIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;

    // Add styles
    messageEl.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${getMessageColor(type)};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 3000;
        max-width: 400px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;

    document.body.appendChild(messageEl);

    // Animate in
    setTimeout(() => {
        messageEl.style.transform = 'translateX(0)';
    }, 100);

    // Auto remove after 5 seconds
    setTimeout(() => {
        messageEl.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.parentNode.removeChild(messageEl);
            }
        }, 300);
    }, 5000);
}

function getMessageIcon(type) {
    const icons = {
        'success': 'fa-check-circle',
        'error': 'fa-exclamation-circle',
        'info': 'fa-info-circle',
        'warning': 'fa-exclamation-triangle'
    };
    return icons[type] || icons.info;
}

function getMessageColor(type) {
    const colors = {
        'success': '#10b981',
        'error': '#dc2626',
        'info': '#3b82f6',
        'warning': '#f59e0b'
    };
    return colors[type] || colors.info;
}

// Utility Functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function validatePhone(phone) {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
        return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }
    return phone;
}

// Analytics and Tracking (placeholder for real analytics)
function trackEvent(eventName, data) {
    console.log('Event tracked:', eventName, data);
    // In a real application, you would send this to Google Analytics or similar
}

// Track page views
document.addEventListener('DOMContentLoaded', function() {
    trackEvent('page_view', {
        page: window.location.pathname,
        title: document.title
    });
});

// Track form interactions
document.getElementById('service-type').addEventListener('change', function() {
    trackEvent('service_selected', { service: this.value });
});

document.querySelectorAll('.service-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const service = this.closest('.service-card').dataset.service;
        trackEvent('quote_requested', { service: service });
    });
});

// Performance optimization - Lazy loading images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
lazyLoadImages();

// Service Worker registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(error) {
                console.log('ServiceWorker registration failed');
            });
    });
}
