/**
 * Enhanced UI JavaScript for FOSSEE Workshop Booking
 * Provides modern interactions, animations, and user experience enhancements
 */

class EnhancedUI {
    constructor() {
        this.init();
    }

    init() {
        this.setupLoadingScreen();
        this.setupNavbarEffects();
        this.setupScrollAnimations();
        this.setupFormEnhancements();
        this.setupButtonEffects();
        this.setupAccessibility();
        this.setupNotifications();
        this.setupParallax();
    }

    setupLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            // Simulate loading time
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                    // Trigger page animation
                    document.body.classList.add('loaded');
                }, 300);
            }, 800);
        }
    }

    setupNavbarEffects() {
        const navbar = document.getElementById('main-navbar');
        if (!navbar) return;

        let lastScroll = 0;
        let ticking = false;

        const updateNavbar = () => {
            const currentScroll = window.pageYOffset;
            
            // Add glass effect on scroll
            if (currentScroll > 50) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
            
            // Hide/show navbar based on scroll direction
            if (currentScroll > lastScroll && currentScroll > 200) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
            
            lastScroll = currentScroll;
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateNavbar);
                ticking = true;
            }
        });

        // Smooth dropdown animations
        document.querySelectorAll('.dropdown-toggle').forEach(dropdown => {
            dropdown.addEventListener('show.bs.dropdown', function() {
                const menu = this.nextElementSibling;
                if (menu) {
                    menu.style.opacity = '0';
                    menu.style.transform = 'translateY(-10px) scale(0.95)';
                    
                    setTimeout(() => {
                        menu.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
                        menu.style.opacity = '1';
                        menu.style.transform = 'translateY(0) scale(1)';
                    }, 10);
                }
            });
        });
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    
                    // Add staggered animation for child elements
                    const children = entry.target.querySelectorAll('.btn, .form-control, h1, h2, h3, p');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('slide-in');
                        }, index * 100);
                    });
                    
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all content cards and sections
        document.querySelectorAll('.content-card, .card, section, .alert').forEach(el => {
            observer.observe(el);
        });
    }

    setupFormEnhancements() {
        // Enhanced form field interactions
        document.querySelectorAll('.form-control').forEach(input => {
            const formGroup = input.closest('.form-group') || input.closest('.mb-3') || input.parentElement;
            
            // Focus effects
            input.addEventListener('focus', function() {
                formGroup.classList.add('focused');
                this.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                formGroup.classList.remove('focused');
                this.classList.remove('focused');
            });

            // Real-time validation feedback
            input.addEventListener('input', function() {
                this.classList.remove('is-invalid', 'is-valid');
                
                if (this.checkValidity()) {
                    this.classList.add('is-valid');
                } else if (this.value.length > 0) {
                    this.classList.add('is-invalid');
                }
            });
        });

        // Enhanced file input styling
        document.querySelectorAll('input[type="file"]').forEach(fileInput => {
            const wrapper = document.createElement('div');
            wrapper.className = 'file-input-wrapper';
            fileInput.parentNode.insertBefore(wrapper, fileInput);
            wrapper.appendChild(fileInput);

            const label = document.createElement('label');
            label.className = 'file-input-label btn btn-outline-primary';
            label.innerHTML = '<i class="bi bi-cloud-upload me-2"></i>Choose File';
            label.setAttribute('for', fileInput.id);
            wrapper.appendChild(label);

            fileInput.addEventListener('change', function() {
                const fileName = this.files[0]?.name || 'No file chosen';
                label.innerHTML = `<i class="bi bi-check-circle me-2"></i>${fileName}`;
                label.classList.remove('btn-outline-primary');
                label.classList.add('btn-success');
            });
        });
    }

    setupButtonEffects() {
        // Ripple effect for all buttons
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');
                
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });

            // Loading state for form submissions
            if (button.type === 'submit') {
                button.addEventListener('click', function() {
                    const form = this.closest('form');
                    if (form && form.checkValidity()) {
                        this.disabled = true;
                        this.innerHTML = '<span class="loading-spinner me-2"></span>Processing...';
                        
                        // Re-enable after 10 seconds as failsafe
                        setTimeout(() => {
                            this.disabled = false;
                            this.innerHTML = this.dataset.originalText || 'Submit';
                        }, 10000);
                    }
                });
            }
        });
    }

    setupAccessibility() {
        // Keyboard navigation enhancement
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });

        document.addEventListener('mousedown', function() {
            document.body.classList.remove('keyboard-navigation');
        });

        // Enhanced focus management for modals
        document.addEventListener('shown.bs.modal', function(e) {
            const modal = e.target;
            const focusableElements = modal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            
            if (focusableElements.length > 0) {
                focusableElements[0].focus();
            }
        });

        // Skip link enhancement
        const skipLink = document.querySelector('.skip-link');
        if (skipLink) {
            skipLink.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.focus();
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }
    }

    setupNotifications() {
        // Enhanced toastr configuration
        if (typeof toastr !== 'undefined') {
            toastr.options = {
                "closeButton": true,
                "debug": false,
                "newestOnTop": true,
                "progressBar": true,
                "positionClass": "toast-top-right",
                "preventDuplicates": true,
                "showDuration": "300",
                "hideDuration": "1000",
                "timeOut": "5000",
                "extendedTimeOut": "1000",
                "showEasing": "swing",
                "hideEasing": "linear",
                "showMethod": "fadeIn",
                "hideMethod": "fadeOut",
                "tapToDismiss": true
            };

            // Custom notification styles
            const style = document.createElement('style');
            style.textContent = `
                .toast {
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
                    border-radius: 12px;
                }
                .toast-success { border-left: 4px solid #28a745; }
                .toast-error { border-left: 4px solid #dc3545; }
                .toast-warning { border-left: 4px solid #ffc107; }
                .toast-info { border-left: 4px solid #17a2b8; }
            `;
            document.head.appendChild(style);
        }
    }

    setupParallax() {
        // Subtle parallax effect for background elements
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.parallax-element');
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.speed || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    // Utility methods
    showSuccessAnimation(element) {
        const checkmark = document.createElement('div');
        checkmark.innerHTML = `
            <svg class="success-checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                <circle class="success-checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
                <path class="success-checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
            </svg>
        `;
        
        element.appendChild(checkmark);
        
        setTimeout(() => {
            checkmark.remove();
        }, 2000);
    }

    createLoadingState(button, text = 'Loading...') {
        button.dataset.originalText = button.innerHTML;
        button.disabled = true;
        button.innerHTML = `<span class="loading-spinner me-2"></span>${text}`;
    }

    removeLoadingState(button) {
        button.disabled = false;
        button.innerHTML = button.dataset.originalText || 'Submit';
    }
}

// Initialize enhanced UI when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new EnhancedUI();
});

// Service Worker Registration for PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Performance optimization
window.addEventListener('load', function() {
    // Preload critical resources
    const criticalImages = [
        // Add any critical images here
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EnhancedUI;
}