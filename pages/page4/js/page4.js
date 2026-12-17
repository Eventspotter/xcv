/**
 * Page 4 — Bouquet Test
 * Plays the video rendered directly from tools/lily_bouquet.py (identical output).
 * The first INTRO_SECONDS play once (particle intro); afterwards the
 * LOOP_SECONDS rotation repeats seamlessly, mirroring the Python script.
 */
(() => {
  "use strict";

  const INTRO_SECONDS = 4.0; // INTRO_SECONDS in lily_bouquet.py
  const video = document.getElementById("bouquet-video");
  const audio = document.getElementById("bg-audio");

  function loopFromIntro() {
    video.currentTime = INTRO_SECONDS;
    video.play().catch(() => {});
  }

  video.addEventListener("ended", loopFromIntro);
  video.addEventListener("timeupdate", () => {
    if (video.duration && video.currentTime >= video.duration - 0.04) {
      loopFromIntro();
    }
  });

  video.play().catch(() => {});

  audio.play().catch(() => {
    const start = () => audio.play().catch(() => {});
    window.addEventListener("pointerdown", start, { once: true });
    window.addEventListener("keydown", start, { once: true });
  });
})();
