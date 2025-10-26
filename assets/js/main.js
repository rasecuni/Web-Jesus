/**
 * JavaScript Principal - Jay Be Mobiliario
 * Funcionalidad y efectos interactivos del sitio web
 */

// ============================================
// NAVEGACIÓN SUAVE (Smooth Scroll)
// ============================================

/**
 * Implementa scroll suave para todos los enlaces internos
 */
function initSmoothScroll() {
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


// ============================================
// EFECTO DE HEADER AL HACER SCROLL
// ============================================

/**
 * Cambia el estilo del header cuando el usuario hace scroll
 */
function initHeaderScrollEffect() {
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.background = 'white';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });
}


// ============================================
// ANIMACIONES AL HACER SCROLL (Intersection Observer)
// ============================================

/**
 * Anima elementos cuando entran en el viewport
 */
function initScrollAnimations() {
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

    // Seleccionar elementos a animar
    const animatedElements = document.querySelectorAll(
        '.feature-card, .service-card, .step, .benefit-card, .model-step'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}


// ============================================
// MENÚ MÓVIL (HAMBURGER MENU)
// ============================================

/**
 * Inicializa el menú hamburguesa para dispositivos móviles
 * Nota: Requiere agregar el botón hamburguesa en el HTML
 */
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }
}


// ============================================
// TRACKING DE EVENTOS (Opcional)
// ============================================

/**
 * Rastrea clics en botones importantes para analítica
 */
function initEventTracking() {
    // Click en botones de WhatsApp
    document.querySelectorAll('a[href*="whatsapp"]').forEach(button => {
        button.addEventListener('click', () => {
            console.log('Click en WhatsApp');
            // Aquí puedes integrar Google Analytics o Facebook Pixel
            // gtag('event', 'whatsapp_click', { ... });
        });
    });

    // Click en botones de cotización
    document.querySelectorAll('.cta-header, .btn-primary').forEach(button => {
        button.addEventListener('click', () => {
            console.log('Click en botón de cotización');
            // gtag('event', 'cotizacion_click', { ... });
        });
    });
}


// ============================================
// LAZY LOADING DE IMÁGENES (Opcional)
// ============================================

/**
 * Carga diferida de imágenes para mejorar el rendimiento
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}


// ============================================
// VALIDACIÓN DE FORMULARIO DE CONTACTO (Si se agrega)
// ============================================

/**
 * Valida formulario de contacto antes de enviar
 */
function initFormValidation() {
    const form = document.querySelector('#contact-form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Validar campos
            const name = form.querySelector('#name').value.trim();
            const email = form.querySelector('#email').value.trim();
            const message = form.querySelector('#message').value.trim();

            if (!name || !email || !message) {
                alert('Por favor completa todos los campos');
                return;
            }

            if (!isValidEmail(email)) {
                alert('Por favor ingresa un email válido');
                return;
            }

            // Aquí puedes enviar el formulario
            console.log('Formulario válido, enviando...');
            // form.submit();
        });
    }
}

/**
 * Valida formato de email
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


// ============================================
// INICIALIZACIÓN
// ============================================

/**
 * Inicializa todas las funciones cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    initHeaderScrollEffect();
    initScrollAnimations();
    initMobileMenu();
    initEventTracking();
    initLazyLoading();
    initFormValidation();

    console.log('Jay Be Mobiliario - Sitio web cargado correctamente ✓');
});


// ============================================
// UTILIDADES
// ============================================

/**
 * Detecta si el usuario está en dispositivo móvil
 */
function isMobile() {
    return window.innerWidth <= 768;
}

/**
 * Debounce para optimizar eventos que se disparan frecuentemente
 */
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

// Exportar funciones útiles (si usas módulos ES6)
// export { isMobile, debounce, isValidEmail };
