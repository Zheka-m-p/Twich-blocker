const limitInput = document.getElementById('limitInput');
const urlInput = document.getElementById('urlInput');
const saveBtn = document.getElementById('saveBtn');
const status = document.getElementById('status');
const progressBar = document.getElementById('progressBar');

// Функция для обновления текста статуса и шкалы прогресса
function updateStatusDisplay(usedTime, limitMinsFromStorage) {
  const minsUsed = Math.floor((usedTime || 0) / 60);
  const limitMins = limitMinsFromStorage || parseInt(limitInput.value) || 30;

  status.innerText = `Сегодня проведено в Twitch: ${minsUsed} мин (Лимит: ${limitMins} мин)`;

  // Вычисляем процент использования
  const percent = Math.min(100, (minsUsed / limitMins) * 100);
  progressBar.style.width = percent + '%';
}

// Загружаем текущие данные из памяти при открытии окошка
chrome.storage.local.get(["limitMins", "redirectUrl", "usedTime"], (res) => {
  if (res.limitMins) limitInput.value = res.limitMins;
  if (res.redirectUrl) urlInput.value = res.redirectUrl;

  updateStatusDisplay(res.usedTime, res.limitMins);
});

// Сохранение по клику
saveBtn.onclick = () => {
  chrome.storage.local.set({
    limitMins: parseInt(limitInput.value) || 30,
    redirectUrl: urlInput.value || "https://stepik.org"
  }, () => {
    status.innerText = "Настройки сохранены!";
    // Обновляем статус сразу после сохранения
    chrome.storage.local.get(["usedTime", "limitMins"], (res) => {
      updateStatusDisplay(res.usedTime, res.limitMins);
    });
  });
};

// Слушаем изменения в хранилище (в фоне каждую секунду) и обновляем статус
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'local' && changes.usedTime) {
    // При изменении usedTime нужно подтянуть актуальный лимит
    chrome.storage.local.get(["limitMins"], (res) => {
        updateStatusDisplay(changes.usedTime.newValue, res.limitMins);
    });
  }
});
