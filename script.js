// Countdown to the wedding Muhurtham: 1 April 2027, 8:15 AM India Standard Time (IST).
(() => {
  const weddingDate = new Date(Date.UTC(2027, 3, 1, 2, 45, 0));
  const countdown = document.getElementById('countdown');

  const fields = {
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds')
  };

  function updateCountdown() {
    if (!countdown || !fields.days) return;

    const distance = weddingDate.getTime() - Date.now();

    if (distance <= 0) {
      countdown.innerHTML =
        '<p class="countdown-note">The celebrations have begun. With love, Ranjani &amp; Aditya.</p>';
      return;
    }

    fields.days.textContent = Math.floor(distance / 86400000);
    fields.hours.textContent = Math.floor((distance / 3600000) % 24);
    fields.minutes.textContent = Math.floor((distance / 60000) % 60);
    fields.seconds.textContent = Math.floor((distance / 1000) % 60);
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // Reveal long-scroll sections gently as they enter view.
  document.documentElement.classList.add('js-ready');

  const revealItems = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, activeObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            activeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
})();


// Compact native-audio control. No banner, song title, or artist credits are displayed.
(() => {
  const toggle = document.getElementById('musicToggle');
  const audio = document.getElementById('weddingAudio');

  if (!toggle || !audio) return;

  let hasStarted = false;

  const updateIcon = () => {
    const isMuted = audio.muted;

    toggle.classList.toggle('is-muted', isMuted);

    const label = !hasStarted
      ? 'Play wedding music'
      : (isMuted ? 'Unmute wedding music' : 'Mute wedding music');

    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('title', label);
    toggle.setAttribute('aria-pressed', String(isMuted));
  };

  toggle.addEventListener('click', async () => {
    if (!hasStarted || audio.paused || audio.ended) {
      audio.muted = false;

      try {
        await audio.play();
        hasStarted = true;
      } catch (error) {
        // The MP3 must be present in the assets folder.
        toggle.setAttribute(
          'aria-label',
          'Wedding music unavailable. Add assets/neelashalabame.mp3'
        );
        toggle.setAttribute(
          'title',
          'Add assets/neelashalabame.mp3 to enable music'
        );
        return;
      }
    } else {
      audio.muted = !audio.muted;
    }

    updateIcon();
  });

  audio.addEventListener('play', () => {
    hasStarted = true;
    updateIcon();
  });

  audio.addEventListener('ended', () => {
    hasStarted = false;
    audio.muted = false;
    updateIcon();
  });

  updateIcon();
})();