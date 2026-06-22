const foldingSection = document.querySelector(".folding");

if (foldingSection) {
  let lastScrollY = window.scrollY;
  let hasScrolledDown = false;

  window.addEventListener(
    "scroll",
    () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY) {
        hasScrolledDown = true;
      }

      lastScrollY = currentScrollY;
    },
    { passive: true }
  );

  const foldingObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && hasScrolledDown && entry.boundingClientRect.top > 0) {
          foldingSection.classList.add("is-fold-animated");
          foldingObserver.unobserve(foldingSection);
        }
      });
    },
    { threshold: 0.42 }
  );

  foldingObserver.observe(foldingSection);
}

const productPoints = Array.from(document.querySelectorAll(".product-point"));
const hotspotCards = Array.from(document.querySelectorAll(".hotspot-card"));
const hotspotStage = document.querySelector(".hotspot-stage");

const positionHotspotCard = (point, card) => {
  if (!hotspotStage || window.matchMedia("(max-width: 720px)").matches) {
    card.style.removeProperty("--hotspot-card-x");
    card.style.removeProperty("--hotspot-card-y");
    card.style.removeProperty("--hotspot-card-shift-x");
    card.style.removeProperty("--hotspot-card-shift-y");
    return;
  }

  const gap = 18;
  const edge = 16;
  const stageRect = hotspotStage.getBoundingClientRect();
  const pointRect = point.getBoundingClientRect();
  const cardWidth = card.offsetWidth;
  const cardHeight = card.offsetHeight;
  const pointX = pointRect.left - stageRect.left + pointRect.width / 2;
  const pointY = pointRect.top - stageRect.top + pointRect.height / 2;
  const opensRight = pointX < stageRect.width / 2;
  let x = opensRight ? pointX + gap : pointX - gap - cardWidth;
  let y = pointY - cardHeight / 2;

  if (pointY < stageRect.height * 0.35) {
    y = pointY + gap;
  }

  if (pointY > stageRect.height * 0.65) {
    y = pointY - gap - cardHeight;
  }

  x = Math.min(Math.max(x, edge), stageRect.width - cardWidth - edge);
  y = Math.min(Math.max(y, edge), stageRect.height - cardHeight - edge);

  card.style.setProperty("--hotspot-card-x", `${x}px`);
  card.style.setProperty("--hotspot-card-y", `${y}px`);
  card.style.setProperty("--hotspot-card-shift-x", "0px");
  card.style.setProperty("--hotspot-card-shift-y", "0px");
};

const activateProductPoint = (id) => {
  const activePoint = productPoints.find((point) => point.dataset.hotspot === id);
  const activeCard = hotspotCards.find((card) => card.dataset.hotspotCard === id);

  productPoints.forEach((point) => {
    point.classList.toggle("is-active", point.dataset.hotspot === id);
  });

  hotspotCards.forEach((card) => {
    card.classList.toggle("is-active", card.dataset.hotspotCard === id);
  });

  if (activePoint && activeCard) {
    positionHotspotCard(activePoint, activeCard);
  }
};

const closeProductPoints = () => {
  productPoints.forEach((point) => point.classList.remove("is-active"));
  hotspotCards.forEach((card) => card.classList.remove("is-active"));
};

if (productPoints.length && hotspotCards.length) {
  productPoints.forEach((point) => {
    point.addEventListener("click", (event) => {
      event.stopPropagation();
      activateProductPoint(point.dataset.hotspot);
    });
  });

  hotspotCards.forEach((card) => {
    card.addEventListener("click", (event) => event.stopPropagation());
  });

  document.addEventListener("click", closeProductPoints);
  window.addEventListener("resize", () => {
    const activePoint = productPoints.find((point) => point.classList.contains("is-active"));
    const activeCard = hotspotCards.find((card) => card.classList.contains("is-active"));

    if (activePoint && activeCard) {
      positionHotspotCard(activePoint, activeCard);
    }
  });

  activateProductPoint(productPoints[0].dataset.hotspot);
}

const carryStory = document.querySelector(".carry-story");

if (carryStory) {
  let isCarryTicking = false;

  const updateCarryParallax = () => {
    const rect = carryStory.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const progress = (viewportHeight - rect.top) / (viewportHeight + rect.height);
    const clampedProgress = Math.min(Math.max(progress, 0), 1);
    const offset = (clampedProgress - 0.5) * -42;

    carryStory.style.setProperty("--carry-parallax", `${offset.toFixed(2)}px`);
  };

  const requestCarryUpdate = () => {
    if (isCarryTicking) return;

    isCarryTicking = true;
    window.requestAnimationFrame(() => {
      updateCarryParallax();
      isCarryTicking = false;
    });
  };

  window.addEventListener("scroll", requestCarryUpdate, { passive: true });
  window.addEventListener("resize", requestCarryUpdate);
  updateCarryParallax();
}
