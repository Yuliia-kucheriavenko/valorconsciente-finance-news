// Cookie Popup Logic
document.addEventListener('DOMContentLoaded', function() {
    const cookiePopup = document.getElementById('cookiePopup');
    const acceptBtn = document.getElementById('acceptCookies');
    const declineBtn = document.getElementById('declineCookies');
    
    if (cookiePopup) {
        const cookieAccepted = localStorage.getItem('vc_cookie_accepted');
        
        if (!cookieAccepted) {
            setTimeout(() => {
                cookiePopup.classList.add('show');
            }, 1000);
        }
        
        if (acceptBtn) {
            acceptBtn.addEventListener('click', function() {
                localStorage.setItem('vc_cookie_accepted', 'true');
                cookiePopup.classList.remove('show');
            });
        }
        
        if (declineBtn) {
            declineBtn.addEventListener('click', function() {
                localStorage.setItem('vc_cookie_accepted', 'false');
                cookiePopup.classList.remove('show');
            });
        }
    }
});

// Form Validation for Contact Form
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const firstName = document.getElementById('firstName');
            const lastName = document.getElementById('lastName');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const service = document.getElementById('service');
            
            // Clear previous errors
            document.querySelectorAll('.invalid-feedback').forEach(el => el.style.display = 'none');
            document.querySelectorAll('.form-control, .form-select').forEach(el => el.classList.remove('is-invalid'));
            
            // Validate First Name
            if (!firstName.value.trim()) {
                showError(firstName, 'Por favor, introduce tu nombre.');
                isValid = false;
            }
            
            // Validate Last Name
            if (!lastName.value.trim()) {
                showError(lastName, 'Por favor, introduce tu apellido.');
                isValid = false;
            }
            
            // Validate Email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim() || !emailPattern.test(email.value)) {
                showError(email, 'Por favor, introduce un email válido.');
                isValid = false;
            }
            
            // Validate Phone (only digits)
            const phonePattern = /^\d+$/;
            if (!phone.value.trim() || !phonePattern.test(phone.value)) {
                showError(phone, 'Por favor, introduce solo números en el teléfono.');
                isValid = false;
            }
            
            // Validate Service Selection
            if (!service.value) {
                showError(service, 'Por favor, selecciona un servicio.');
                isValid = false;
            }
            
            if (isValid) {
                window.location.href = 'thankyou.html';
            }
        });
    }
    
    function showError(element, message) {
        element.classList.add('is-invalid');
        const feedback = element.nextElementSibling;
        if (feedback && feedback.classList.contains('invalid-feedback')) {
            feedback.textContent = message;
            feedback.style.display = 'block';
        }
    }
});

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile Menu Close on Link Click
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth < 992) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: true
                });
            }
        });
    });
});

