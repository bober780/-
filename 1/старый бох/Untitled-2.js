function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100; // Скорость увеличения счетчика

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            clearInterval(timer);
            current = target;
        }
        element.textContent = Math.floor(current);
    }, 20); // Интервал обновления (в миллисекундах)
}

// Запуск анимации для каждого счетчика после загрузки страницы
window.onload = function() {
    animateCounter(document.getElementById('counter1'), 154);
    animateCounter(document.getElementById('counter2'), 21);
    animateCounter(document.getElementById('counter3'), 8);
};