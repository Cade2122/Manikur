// Плавная прокрутка для якорей
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
        document.getElementById('menu-toggle').checked = false;
    });
});

// Маска телефона с поддержкой мобильных клавиатур
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let x = e.target.value.replace(/\D/g, '').match(/(\d{0,1})(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})/);
        e.target.value = !x[2] ? x[1] : `+7 (${x[2]}) ${x[3]}-${x[4]}-${x[5]}`.replace(/(-*)$/, '');
    });
}

// Валидация формы
const form = document.getElementById('appointment-form');
const notification = document.getElementById('notification');
const notificationMessage = document.getElementById('notification-message');
const closeNotification = document.querySelector('.close-notification');

function showError(input, message) {
    const formGroup = input.closest('.form-group');
    const errorDiv = formGroup.querySelector('.error-message');
    formGroup.classList.add('error');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

function clearError(input) {
    const formGroup = input.closest('.form-group');
    const errorDiv = formGroup.querySelector('.error-message');
    formGroup.classList.remove('error');
    errorDiv.textContent = '';
    errorDiv.style.display = 'none';
}

function validateForm() {
    let isValid = true;
    const name = document.getElementById('name');
    const phone = document.getElementById('phone');
    const service = document.getElementById('service');

    if (!name.value.trim()) {
        showError(name, 'Введите имя');
        isValid = false;
    } else {
        clearError(name);
    }

    const phoneDigits = phone.value.replace(/\D/g, '');
    if (phoneDigits.length !== 11) {
        showError(phone, 'Введите корректный номер (10 цифр)');
        isValid = false;
    } else {
        clearError(phone);
    }

    if (!service.value) {
        showError(service, 'Выберите услугу');
        isValid = false;
    } else {
        clearError(service);
    }

    return isValid;
}

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        // Имитация отправки (можно заменить на fetch)
        notificationMessage.textContent = 'Спасибо! Я свяжусь с вами в ближайшее время.';
        notification.classList.add('show');
        form.reset();

        setTimeout(() => {
            notification.classList.remove('show');
        }, 5000);
    });
}

// Закрытие уведомления
if (closeNotification) {
    closeNotification.addEventListener('click', () => {
        notification.classList.remove('show');
    });
}

// Кнопка "Наверх"
const scrollBtn = document.getElementById('scrollToTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollBtn.style.display = 'flex';
    } else {
        scrollBtn.style.display = 'none';
    }
});

if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Анимация появления при скролле
const animatedElements = document.querySelectorAll('.service-card, .gallery-item, .testimonial-card, .about-content, .hero-content');
animatedElements.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '50px' });

animatedElements.forEach(el => observer.observe(el));

// Закрытие мобильного меню при клике вне
document.addEventListener('click', (e) => {
    const isBurger = e.target.closest('.burger');
    const isNav = e.target.closest('nav');
    const menuCheckbox = document.getElementById('menu-toggle');
    if (!isBurger && !isNav && menuCheckbox && menuCheckbox.checked) {
        menuCheckbox.checked = false;
    }
});

// Свайп для закрытия мобильного меню
let touchStartX = 0;
let touchEndX = 0;
const menuCheckbox = document.getElementById('menu-toggle');
const nav = document.querySelector('nav ul');

if (nav) {
    nav.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    nav.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        if (touchStartX - touchEndX > 50 && menuCheckbox.checked) {
            // свайп влево
            menuCheckbox.checked = false;
        }
    }, { passive: true });
}

// Ленивая загрузка iframe карты (дублирование на всякий случай)
const mapIframe = document.querySelector('.map-container iframe');
if (mapIframe) {
    mapIframe.setAttribute('loading', 'lazy');
}