// Интервал проверки — 1 секунда
setInterval(() => {
  // Загружаем настройки из памяти
  chrome.storage.local.get(["usedTime", "lastReset", "limitMins", "redirectUrl"], (res) => {
    const today = new Date().toLocaleDateString();

    // Настройки по умолчанию, если они еще не заданы в меню
    const limitSeconds = (res.limitMins || 30) * 60;
    const redirectUrl = res.redirectUrl || "https://stepik.org";

    // Сбрасываем время, если наступил новый день
    let used = res.lastReset === today ? (res.usedTime || 0) : 0;

    // Ищем все открытые вкладки
    chrome.tabs.query({}, (tabs) => {
      // Проверяем наличие вкладок Twitch
      const twitchTabs = tabs.filter(t => t.url?.includes("twitch.tv"));

      if (twitchTabs.length > 0) {
        if (used >= limitSeconds) {
          // Если лимит превышен — редиректим все вкладки Twitch
          twitchTabs.forEach(t => chrome.tabs.update(t.id, { url: redirectUrl }));
        } else {
          // Если лимит не вышел — добавляем 1 секунду к потраченному времени
          chrome.storage.local.set({ usedTime: used + 1, lastReset: today });
        }
      }
    });
  });
}, 1000);
