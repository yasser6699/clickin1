/**
 * Clikin Tech - Main JavaScript
 * Core functionality and utilities
 */

// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
  // Initialize AOS
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      offset: 100
    });
  }
});

// Utility Functions
const Utils = {
  // Smooth scroll to element
  smoothScroll: function(target, offset = 80) {
    const element = document.querySelector(target);
    if (element) {
      const targetPosition = element.offsetTop - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  },

  // Debounce function
  debounce: function(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Check if element is in viewport
  isInViewport: function(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  },

  // Add loading state to button
  setLoadingState: function(button, isLoading) {
    if (isLoading) {
      button.classList.add('loading');
      button.disabled = true;
      button.dataset.originalText = button.textContent;
      button.textContent = 'Loading...';
    } else {
      button.classList.remove('loading');
      button.disabled = false;
      button.textContent = button.dataset.originalText || button.textContent;
    }
  }
};

// Navigation Handler
class Navigation {
  constructor() {
    this.header = document.querySelector('.site-header');
    this.menuToggle = document.getElementById('menuToggle');
    this.navList = document.querySelector('.nav-list');
    this.init();
  }

  init() {
    this.setupScrollEffect();
    this.setupMobileMenu();
    this.setupSmoothScroll();
  }

  setupScrollEffect() {
    const handleScroll = Utils.debounce(() => {
      if (window.scrollY > 100) {
        this.header.classList.add('scrolled');
      } else {
        this.header.classList.remove('scrolled');
      }
    }, 10);

    window.addEventListener('scroll', handleScroll);
  }

  setupMobileMenu() {
    if (this.menuToggle && this.navList) {
      this.menuToggle.addEventListener('click', () => {
        this.navList.classList.toggle('active');
        this.menuToggle.setAttribute('aria-expanded', 
          this.navList.classList.contains('active')
        );
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (!this.header.contains(e.target)) {
          this.navList.classList.remove('active');
          this.menuToggle.setAttribute('aria-expanded', 'false');
        }
      });

      // Close menu when clicking nav links
      this.navList.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', () => {
          this.navList.classList.remove('active');
          this.menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = anchor.getAttribute('href');
        if (target && target !== '#') {
          Utils.smoothScroll(target);
        }
      });
    });
  }
}

// Contact Form Handler
class ContactForm {
  constructor() {
    this.form = document.getElementById('contactForm');
    this.init();
  }

  init() {
    if (this.form) {
      this.form.addEventListener('submit', this.handleSubmit.bind(this));
      this.setupValidation();
    }
  }

  setupValidation() {
    const inputs = this.form.querySelectorAll('input[required], textarea[required]');
    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearErrors(input));
    });
  }

  validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Remove existing error styling
    this.clearErrors(field);

    if (field.hasAttribute('required') && !value) {
      isValid = false;
      errorMessage = 'This field is required';
    } else if (field.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
      }
    }

    if (!isValid) {
      this.showFieldError(field, errorMessage);
    }

    return isValid;
  }

  showFieldError(field, message) {
    field.classList.add('error');
    
    // Remove existing error message
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
      existingError.remove();
    }

    // Add error message
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    field.parentNode.appendChild(errorElement);
  }

  clearErrors(field) {
    field.classList.remove('error');
    const errorMessage = field.parentNode.querySelector('.error-message');
    if (errorMessage) {
      errorMessage.remove();
    }
  }

  async handleSubmit(e) {
    e.preventDefault();
    
    const submitButton = this.form.querySelector('button[type="submit"]');
    const formData = new FormData(this.form);
    
    // Validate all required fields
    const requiredFields = this.form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });

    if (!isValid) {
      this.showNotification('Please correct the errors above.', 'error');
      return;
    }

    // Set loading state
    Utils.setLoadingState(submitButton, true);

    try {
      // Simulate form submission (replace with actual endpoint)
      await this.simulateSubmission(formData);
      
      this.showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
      this.form.reset();
    } catch (error) {
      console.error('Form submission error:', error);
      this.showNotification('Sorry, there was an error sending your message. Please try again.', 'error');
    } finally {
      Utils.setLoadingState(submitButton, false);
    }
  }

  async simulateSubmission(formData) {
    // Simulate API call delay
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Form data submitted:', Object.fromEntries(formData));
        resolve();
      }, 1500);
    });
  }

  showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
      existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Add to page
    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => {
      notification.classList.add('show');
    }, 100);

    // Auto-remove after 5 seconds
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => {
        if (notification.parentNode) {
          notification.remove();
        }
      }, 300);
    }, 5000);
  }
}

// Performance Optimization
class Performance {
  constructor() {
    this.init();
  }

  init() {
    this.lazyLoadImages();
    this.preloadCriticalResources();
  }

  lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
          }
        });
      });

      images.forEach(img => imageObserver.observe(img));
    } else {
      // Fallback for older browsers
      images.forEach(img => {
        img.src = img.dataset.src;
        img.classList.remove('lazy');
      });
    }
  }

  preloadCriticalResources() {
    const criticalImages = [
      'assets/img/hero-AI-bg.png',
      'assets/img/logo.png'
    ];

    criticalImages.forEach(src => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = src;
      document.head.appendChild(link);
    });
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  new Navigation();
  new ContactForm();
  new Performance();
});

// Export for use in other modules
window.ClikinTech = {
  Utils,
  Navigation,
  ContactForm,
  Performance
};