const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const lengthValEl = document.getElementById('length-val');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const russianUpperEl = document.getElementById('russianUpper');
const russianLowerEl = document.getElementById('russianLower');
const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');

const chars = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    number: '0123456789',
    symbol: '!@#$%^&*()_+~`|}{[]:;?><,./-=',
    russianUpper: 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ',
    russianLower: 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'
};

lengthEl.addEventListener('input', () => {
    lengthValEl.textContent = lengthEl.value;
});

function generatePassword() {
    const length = +lengthEl.value;
    let pool = '';

    if (uppercaseEl.checked) pool += chars.upper;
    if (lowercaseEl.checked) pool += chars.lower;
    if (numbersEl.checked) pool += chars.number;
    if (symbolsEl.checked) pool += chars.symbol;
    if (russianUpperEl.checked) pool += chars.russianUpper;
    if (russianLowerEl.checked) pool += chars.russianLower;

    if (pool === '') {
        alert('Пожалуйста, выберите хотя бы один тип символов!');
        return;
    }

    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * pool.length);
        password += pool[randomIndex];
    }

    resultEl.value = password;
}

copyBtn.addEventListener('click', () => {
    if (!resultEl.value) return;

    navigator.clipboard.writeText(resultEl.value).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✅';
        copyBtn.style.background = '#444444';

        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = '#1a1a1a';
        }, 1500);
    });
});

generateBtn.addEventListener('click', generatePassword);
generatePassword();
