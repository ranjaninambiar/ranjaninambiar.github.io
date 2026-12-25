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
// (() => {
//   const toggle = document.getElementById('musicToggle');
//   const audio = document.getElementById('weddingAudio');

//   if (!toggle || !audio) return;

//   let hasStarted = false;

//   const updateIcon = () => {
//     const isMuted = audio.muted;

//     toggle.classList.toggle('is-muted', isMuted);

//     const label = !hasStarted
//       ? 'Play wedding music'
//       : (isMuted ? 'Unmute wedding music' : 'Mute wedding music');

//     toggle.setAttribute('aria-label', label);
//     toggle.setAttribute('title', label);
//     toggle.setAttribute('aria-pressed', String(isMuted));
//   };

//   toggle.addEventListener('click', async () => {
//     if (!hasStarted || audio.paused || audio.ended) {
//       audio.muted = false;

//       try {
//         await audio.play();
//         hasStarted = true;
//       } catch (error) {
//         // The MP3 must be present in the assets folder.
//         toggle.setAttribute(
//           'aria-label',
//           'Wedding music unavailable. Add assets/neelashalabame.mp3'
//         );
//         toggle.setAttribute(
//           'title',
//           'Add assets/neelashalabame.mp3 to enable music'
//         );
//         return;
//       }
//     } else {
//       audio.muted = !audio.muted;
//     }

//     updateIcon();
//   });

//   audio.addEventListener('play', () => {
//     hasStarted = true;
//     updateIcon();
//   });

//   audio.addEventListener('ended', () => {
//     hasStarted = false;
//     audio.muted = false;
//     updateIcon();
//   });

//   updateIcon();
// })();

(() => {
  const toggle = document.getElementById('musicToggle');

  const tracks = [
    document.getElementById('weddingAudioA'),
    document.getElementById('weddingAudioB')
  ];

  if (!toggle || tracks.some(track => !track)) return;

  const CROSSFADE_SECONDS = 0.5;

  let activeIndex = 0;
  let hasStarted = false;
  let isMuted = false;
  let isCrossfading = false;
  let fadeProgress = 0;

  const activeTrack = () => tracks[activeIndex];
  const nextTrack = () => tracks[1 - activeIndex];

  function updateVolumes() {
    const outgoing = activeTrack();
    const incoming = nextTrack();

    outgoing.volume = isMuted
      ? 0
      : (isCrossfading ? 1 - fadeProgress : 1);

    incoming.volume = isMuted
      ? 0
      : (isCrossfading ? fadeProgress : 0);
  }

  function updateIcon() {
    toggle.classList.toggle('is-muted', isMuted);

    const label = !hasStarted
      ? 'Play wedding music'
      : (isMuted ? 'Unmute wedding music' : 'Mute wedding music');

    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('title', label);
    toggle.setAttribute('aria-pressed', String(isMuted));
  }

  async function startCrossfade(remaining) {
    if (isCrossfading || !hasStarted) return;

    const outgoing = activeTrack();
    const incoming = nextTrack();

    isCrossfading = true;
    fadeProgress = 0;

    incoming.pause();
    incoming.currentTime = 0;
    incoming.volume = 0;

    try {
      await incoming.play();
    } catch (error) {
      isCrossfading = false;
      updateVolumes();
      return;
    }

    const duration = Math.max(
      0.05,
      Math.min(CROSSFADE_SECONDS, remaining)
    );

    const startTime = performance.now();

    function fade(now) {
      fadeProgress = Math.min(
        1,
        (now - startTime) / (duration * 1000)
      );

      updateVolumes();

      if (fadeProgress < 1) {
        requestAnimationFrame(fade);
      } else {
        outgoing.pause();
        outgoing.currentTime = 0;

        activeIndex = 1 - activeIndex;
        isCrossfading = false;
        fadeProgress = 0;

        updateVolumes();
      }
    }

    requestAnimationFrame(fade);
  }

  // Check regularly and begin the crossfade near the end.
  window.setInterval(() => {
    const current = activeTrack();

    if (
      !hasStarted ||
      isCrossfading ||
      current.paused ||
      !Number.isFinite(current.duration)
    ) return;

    const remaining = current.duration - current.currentTime;

    if (remaining <= CROSSFADE_SECONDS + 0.15 && remaining > 0) {
      startCrossfade(remaining);
    }
  }, 100);

  // Fallback in case playback reaches the end before the crossfade starts.
  tracks.forEach((track, index) => {
    track.addEventListener('ended', async () => {
      if (!hasStarted || index !== activeIndex || isCrossfading) return;

      const incoming = nextTrack();
      incoming.currentTime = 0;

      try {
        await incoming.play();
        activeIndex = 1 - activeIndex;
        updateVolumes();
      } catch (error) {
        hasStarted = false;
        updateIcon();
      }
    });
  });

  // Circular mute/unmute button.
  toggle.addEventListener('click', async () => {
    if (!hasStarted) {
      try {
        activeTrack().volume = isMuted ? 0 : 1;
        await activeTrack().play();

        hasStarted = true;
      } catch (error) {
        toggle.setAttribute(
          'aria-label',
          'Wedding music unavailable. Check the MP3 file.'
        );
        return;
      }
    } else {
      isMuted = !isMuted;
    }

    updateVolumes();
    updateIcon();
  });

  updateVolumes();
  updateIcon();
})();