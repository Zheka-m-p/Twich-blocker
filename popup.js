const limitInput = document.getElementById('limitInput');
const urlInput = document.getElementById('urlInput');
const saveBtn = document.getElementById('saveBtn');
const status = document.getElementById('status');

// Загружаем текущие данные из памяти при открытии окошка
chrome.storage.local.get(["limitMins", "redirectUrl", "usedTime"], (res) => {
  if (res.limitMins) limitInput.value = res.limitMins;
  if (res.redirectUrl) urlInput.value = res.redirectUrl;

  const minsUsed = Math.floor((res.usedTime || 0) / 60);
  status.innerText = `Сегодня проведено в Twitch: ${minsUsed} мин`;
});

// Сохранение по клику
saveBtn.onclick = () => {
  chrome.storage.local.set({
    limitMins: parseInt(limitInput.value) || 30,
    redirectUrl: urlInput.value || "https://stepik.org"
  }, () => {
    status.innerText = "Настройки сохранены!";
    setTimeout(() => window.close(), 1000); // Закрыть окно через секунду
  });
};
