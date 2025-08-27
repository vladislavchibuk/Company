document.addEventListener("DOMContentLoaded", () => {
  const video = document.querySelector(".video");
  const playBtn = document.querySelector(".play-btn");
  const progress = document.querySelector(".progress");
  const progressBar = document.querySelector(".progress-bar");
  const timeDisplay = document.querySelector(".time");

  // Проверка поддержки видеоформатов
  if (!video.canPlayType) {
    timeDisplay.textContent = "Браузер не поддерживает видео";
    return;
  }

  // Функция форматирования времени
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" + secs : secs}`;
  };

  // Загрузка метаданных
  video.addEventListener("loadedmetadata", () => {
    timeDisplay.textContent = `0:00 / ${formatTime(video.duration)}`;
  });

  // Обработка ошибок
  video.addEventListener("error", () => {
    timeDisplay.textContent = "Ошибка загрузки видео";
  });

  // Управление воспроизведением
  playBtn.addEventListener("click", () => {
    if (video.paused) {
      video.play().catch((e) => {
        console.error("Ошибка воспроизведения:", e);
        // Автовоспроизведение может требовать взаимодействия пользователя
        video.muted = true;
        video.play();
      });
      playBtn.textContent = "❚❚";
    } else {
      video.pause();
      playBtn.textContent = "▶";
    }
  });

  // Обновление прогресса
  video.addEventListener("timeupdate", () => {
    if (video.duration) {
      const progressPercent = (video.currentTime / video.duration) * 100;
      progress.style.width = `${progressPercent}%`;
      timeDisplay.textContent = `${formatTime(
        video.currentTime
      )} / ${formatTime(video.duration)}`;
    }
  });

  // Перемотка
  progressBar.addEventListener("click", (e) => {
    if (video.duration) {
      const newTime = (e.offsetX / progressBar.clientWidth) * video.duration;
      video.currentTime = newTime;
    }
  });

  // Завершение воспроизведения
  video.addEventListener("ended", () => {
    playBtn.textContent = "▶";
    progress.style.width = "0%";
  });
});
