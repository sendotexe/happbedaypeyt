window.addEventListener('load', () => {
  const audio = document.getElementById('bgAudio2');

  // Try to autoplay
  audio.play().then(() => {
    console.log("Audio autoplayed successfully 🎵");
    startConfetti();
  }).catch((err) => {
    console.log("Autoplay blocked 🚫", err);

    // Wait for first user interaction
    document.body.addEventListener('click', () => {
      audio.play().then(() => {
        console.log("Audio started after click ✅");
        startConfetti();
      }).catch(e => console.error("Audio failed even after click ❌", e));
    }, { once: true });
  });
});



// Dummy function if no slides are on this page
function startSlideshow() {
  const slides = document.getElementsByClassName("mySlides");
  if (!slides.length) return;

  let slideIndex = 0;

  function showSlides() {
    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1 }

    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
  }

  showSlides();
}

function startConfetti() {
  const duration = 5 * 1000;
  const endTime = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      ticks: 60
    });

    if (Date.now() < endTime) {
      requestAnimationFrame(frame);
    }
  })();
}