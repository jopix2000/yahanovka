// Авторство за DeepSeek V3.2

// Объявляем глобальную переменную для хранения массива фраз
let phrasesArray = [];

// Функция для загрузки данных из JSON-файла
async function loadPhrases() {
    try {
        const response = await fetch('vk_posts.json');
        if (!response.ok) throw new Error('Не удалось загрузить данные');
        const data = await response.json();
        // Извлекаем только тексты из объектов
        phrasesArray = data.map(item => item.text);
        console.log('Загружено фраз:', phrasesArray.length);
    } catch (error) {
        console.error('Ошибка загрузки фраз:', error);
        document.getElementById('phraseDisplay').textContent = 'Ошибка загрузки фраз.';
    }
}

// Функция для получения случайной фразы
function getRandomPhrase() {
    if (phrasesArray.length === 0) {
        return "Фразы еще загружаются...";
    }
    // Генерация случайного индекса в массиве[citation:4][citation:8]
    const randomIndex = Math.floor(Math.random() * phrasesArray.length);
    return phrasesArray[randomIndex];
}

// Функция для обновления текста на странице
function updatePhraseDisplay() {
    const displayElement = document.getElementById('phraseDisplay');
    displayElement.textContent = getRandomPhrase();
}

// Инициализация после полной загрузки страницы
window.addEventListener('DOMContentLoaded', async () => {
    await loadPhrases(); // Сначала загружаем фразы

    // Назначаем функцию на клик по кнопке
    document.getElementById('generateBtn').addEventListener('click', updatePhraseDisplay);

    // Показываем первую случайную фразу сразу после загрузки
    updatePhraseDisplay();
});