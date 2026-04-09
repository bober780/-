// Инициализация EmailJS - замените YOUR_USER_ID на ваш реальный ID
emailjs.init('bXvH1MtW6yOnAAw5S');

document.getElementById('registration-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    if (!validateForm()) {
        return;
    }
    
    const submitBtn = this.querySelector('.submit-btn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправка...';
    
    // Собираем данные формы
    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        date: document.getElementById('date').value || 'Не указана',
        service: document.getElementById('service').value,
        message: document.getElementById('message').value || 'Не указана',
        timestamp: new Date().toLocaleString()
    };
    
    // Отправляем письмо через EmailJS
    emailjs.send('service_e46ucs5 ', template_yd89fwn, formData)
        .then(function() {
            // Успешная отправка
            showSuccessMessage();
        }, function(error) {
            // Ошибка отправки
            console.error('Ошибка отправки:', error);
            alert('Произошла ошибка при отправке. Пожалуйста, попробуйте позже.');
        })
        .finally(function() {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Отправить заявку';
        });
});

// Функция валидации формы
function validateForm() {
    let isValid = true;
    
    // Валидация имени
    const name = document.getElementById('name');
    const nameError = document.getElementById('name-error');
    if (!name.value.trim() || name.value.length < 2) {
        nameError.textContent = 'Пожалуйста, введите ваше имя (минимум 2 символа)';
        isValid = false;
    } else {
        nameError.textContent = '';
    }
    
    // Валидация телефона
    const phone = document.getElementById('phone');
    const phoneError = document.getElementById('phone-error');
    const phoneRegex = /^[\+]\d{1,3}\s?[\(]{0,1}\d{1,4}[\)]{0,1}\s?\d{1,4}[\-]\d{1,4}[\-]\d{1,4}$/;
    if (!phoneRegex.test(phone.value)) {
        phoneError.textContent = 'Введите телефон в формате +7(123)456-78-90';
        isValid = false;
    } else {
        phoneError.textContent = '';
    }
    
    // Добавьте остальные проверки...
    
    return isValid;
}

// Показать сообщение об успехе
function showSuccessMessage() {
    const form = document.getElementById('registration-form');
    form.innerHTML = `
        <div class="success-message">
            <h2>Спасибо за заявку!</h2>
            <p>Мы свяжемся с вами в ближайшее время.</p>
            <a href="index.html" class="submit-btn">Вернуться на главную</a>
        </div>
    `;
}
function showLoading() {
    const loader = document.createElement('div');
    loader.className = 'loader';
    form.appendChild(loader);
}
document.getElementById('email').addEventListener('input', function() {
    validateEmail();
});