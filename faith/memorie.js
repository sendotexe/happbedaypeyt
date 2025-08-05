 window.addEventListener('load', () => {
    const audio = document.getElementById('bgAudio3');

    // Try to autoplay (won't work on most browsers without user interaction)
    audio.play().then(() => {
      console.log("🎵 Music started automatically!");
    }).catch(err => {
      console.log("🚫 Autoplay blocked. Waiting for user click.", err);
      // Fallback: play on first click
      document.body.addEventListener('click', () => {
        audio.play()
          .then(() => console.log("✅ Music started after click!"))
          .catch(err => console.error("❌ Still couldn't play", err));
      }, { once: true });
    });

    startSlideshow(); // If you have slideshow
  });

  function startSlideshow() {
    let slideIndex = 0;
    const slides = document.getElementsByClassName("mySlides");

    function showSlides() {
      for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
      }

      slideIndex++;
      if (slideIndex > slides.length) { slideIndex = 1 }

      slides[slideIndex - 1].style.display = "block";
      setTimeout(showSlides, 3000);
    }

    if (slides.length > 0) {
      showSlides();
    }
  }
