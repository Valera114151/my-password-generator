// Находим все элементы на странице
const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const lengthValEl = document.getElementById('length-val');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');

// Наборы символов
const chars = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    number: '0123456789',
    symbol: '!@#$%^&*()_+~`|}{[]:;?><,./-='
};

// Обновляем цифру длины при движении ползунка
lengthEl.addEventListener('input', () => {
    lengthValEl.textContent = lengthEl.value;
});

// Главная функция генерации
function generatePassword() {
    const length = +lengthEl.value; // Получаем длину
    let pool = ''; // Сюда соберем все разрешенные символы
    
    // Добавляем символы в зависимости от галочек
    if (uppercaseEl.checked) pool += chars.upper;
    if (lowercaseEl.checked) pool += chars.lower;
    if (numbersEl.checked) pool += chars.number;
    if (symbolsEl.checked) pool += chars.symbol;

    // Если пользователь снял все галочки
    if (pool === '') {
        alert('Пожалуйста, выберите хотя бы один тип символов!');
        return;
    }

    // Генерируем пароль
    let password = '';
    for (let i = 0; i < length; i++) {
        // Берем случайный индекс из нашего "пула"
        const randomIndex = Math.floor(Math.random() * pool.length);
        password += pool[randomIndex];
    }

    resultEl.value = password;
}

// Функция копирования
copyBtn.addEventListener('click', () => {
    if (!resultEl.value) return;
    // Копируем текст в буфер обмена
    navigator.clipboard.writeText(resultEl.value).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✅'; // Показываем галочку
        copyBtn.style.background = '#00b894';
        // Возвращаем иконку обратно через 1.5 секунды
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = '#3c3c5a';
        }, 1500);
    });
});

// Запускаем генерацию при нажатии на кнопку
generateBtn.addEventListener('click', generatePassword);

// Запускаем генерацию сразу при загрузке страницы
generatePassword();