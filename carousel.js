document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".plcs-track");
  const previousButton = document.querySelector(".plcs-prev");
  const nextButton = document.querySelector(".plcs-next");

  if (!track || !previousButton || !nextButton) return;

  const originalCards = Array.from(
    track.querySelectorAll(".plcs-card")
  );

  if (originalCards.length < 2) return;


  previousButton.disabled = false;
  nextButton.disabled = false;


  const firstClone = originalCards[0].cloneNode(true);
  const lastClone = originalCards[originalCards.length - 1].cloneNode(true);

  firstClone.setAttribute("aria-hidden", "true");
  lastClone.setAttribute("aria-hidden", "true");

  track.appendChild(firstClone);
  track.insertBefore(lastClone, originalCards[0]);


  const images = Array.from(track.querySelectorAll("img"));

  images.forEach((img) => {
    img.loading = "eager";
  });

  let currentIndex = 1;
  let cardStep = 0;
  let isMoving = false;
  let transitionTimer;

  const transitionDuration = 500;


  function calculateStep() {
    const card = track.querySelector(".plcs-card");

    if (!card) return;

    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap) || parseFloat(styles.gap) || 0;

    cardStep = card.getBoundingClientRect().width + gap;


    clearTimeout(transitionTimer);
    isMoving = false;

    updatePosition(false);
  }


  function updatePosition(animate = true) {
    track.style.transition = animate
      ? `transform ${transitionDuration}ms ease-in-out`
      : "none";

    track.style.transform =
      `translate3d(-${currentIndex * cardStep}px, 0, 0)`;
  }


  function moveCarousel(direction) {
    if (isMoving || cardStep === 0) return;

    isMoving = true;
    currentIndex += direction;

    updatePosition(true);

    clearTimeout(transitionTimer);
    transitionTimer = setTimeout(finishTransition, transitionDuration + 100);
  }


  function finishTransition() {
    if (!isMoving) return;

    clearTimeout(transitionTimer);


    if (currentIndex === originalCards.length + 1) {
      currentIndex = 1;
      updatePosition(false);
    }


    else if (currentIndex === 0) {
      currentIndex = originalCards.length;
      updatePosition(false);
    }

    isMoving = false;
  }

 
  nextButton.addEventListener("click", () => {
    moveCarousel(1);
  });

  previousButton.addEventListener("click", () => {
    moveCarousel(-1);
  });


  track.addEventListener("transitionend", (event) => {
    if (
      event.target !== track ||
      event.propertyName !== "transform"
    ) {
      return;
    }

    finishTransition();
  });


  window.addEventListener("resize", () => {
    requestAnimationFrame(calculateStep);
  });

  const imagePromises = images.map((img) => {
    if (typeof img.decode === "function") {
      return img.decode().catch(() => {});
    }

    if (img.complete) {
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      img.addEventListener("load", resolve, { once: true });
      img.addEventListener("error", resolve, { once: true });
    });
  });

  Promise.all(imagePromises).then(() => {
    requestAnimationFrame(() => {
      calculateStep();
    });
  });
});