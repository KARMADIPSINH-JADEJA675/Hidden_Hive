const slides = Array.from(document.querySelectorAll(".hero-slide"));
const revealItems = Array.from(document.querySelectorAll(".reveal"));
const destinationFrame = document.querySelector("#destination-frame");
const destinationStage = document.querySelector("#destination-stage");
const destinationTitle = document.querySelector("#destination-title");
const destinationLocation = document.querySelector("#destination-location");
const destinationDescription = document.querySelector("#destination-description");
const previousDestinationButton = document.querySelector("#destination-prev");
const nextDestinationButton = document.querySelector("#destination-next");
const cityCarousel = document.querySelector("#city-carousel");
const cityCards = Array.from(document.querySelectorAll(".city-panel"));
const previousCityButton = document.querySelector("#city-prev");
const nextCityButton = document.querySelector("#city-next");
const exploreScroll = document.querySelector("#explore-scroll");
const exploreSlides = Array.from(document.querySelectorAll(".explore-slide"));
const heroLocation = document.querySelector("#hero-location");
const heroLocationTitle = document.querySelector("#hero-location-title");
const heroLocationSubtitle = document.querySelector("#hero-location-subtitle");

let activeSlide = 0;
let activeDestination = 0;
let activeCity = 0;
let isCityAnimating = false;
let isDestinationAnimating = false;
let destinationSwapTimeout = 0;

const heroSlides = [
  {
    title: "Somnath Temple",
    subtitle: "Gir Somnath",
    captionClass: "hero-location-default",
  },
  {
    title: "Modhera Sun Temple",
    subtitle: "Modhera",
    captionClass: "hero-location-default",
  },
  {
    title: "Gir National Park",
    subtitle: "Junagadh",
    captionClass: "hero-location-default",
  },
  {
    title: "Rafeshwar River",
    subtitle: "Morbi",
    captionClass: "hero-location-river",
  },
  {
    title: "Sharmishtha Lake",
    subtitle: "Vadnagar",
    captionClass: "hero-location-lake",
  },
];

const destinations = [
  {
    title: "Statue of Unity",
    location: "Kevadia",
    description: "Epic scale, river views, and a strong starting point for nearby eco-tourism spots.",
    imageClass: "tile-unity",
    href: "statue-of-unity.html",
  },
  {
    title: "Rann of Kutch",
    location: "Kutch",
    description: "A destination with unforgettable atmosphere and opportunities to uncover local culture nearby.",
    imageClass: "tile-rann",
    href: "rann-of-kutch.html",
  },
  {
    title: "Somnath",
    location: "Gir Somnath",
    description: "Blend pilgrimage, seaside calm, and lesser-known places that many visitors skip.",
    imageClass: "tile-somnath",
    href: "somnath.html",
  },
  {
    title: "Dwarka",
    location: "Devbhoomi Dwarka",
    description: "A sacred coastal destination with dramatic skies, temple heritage, and quieter places nearby.",
    imageClass: "tile-dwarka",
    href: "dwarka.html",
  },
];

const cities = [
  {
    title: "Ahmedabad",
    description: "Sabarmati, pol streets, and hidden heritage corners.",
    imageClass: "tile-ahmedabad",
    backdropClass: "tile-city-backdrop",
  },
  {
    title: "Vadodara",
    description: "Royal architecture and quieter cultural gems around the city.",
    imageClass: "tile-vadodara",
    backdropClass: "tile-city-backdrop-two",
  },
  {
    title: "Surat",
    description: "Urban energy, food culture, and nearby relaxed escapes.",
    imageClass: "tile-surat",
    backdropClass: "tile-city-backdrop-three",
  },
  {
    title: "Junagadh",
    description: "Historic routes, Girnar stories, and lesser-seen nature spots.",
    imageClass: "tile-junagadh",
    backdropClass: "tile-city-backdrop-four",
  },
  {
    title: "Bhuj",
    description: "Craft traditions and hidden local experiences beyond the headline desert.",
    imageClass: "tile-bhuj",
    backdropClass: "tile-city-backdrop-five",
  },
];

const destinationImageClasses = destinations.map((item) => item.imageClass);

function showSlide(index) {
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === index);
  });

  if (heroLocationTitle && heroLocationSubtitle && heroSlides[index]) {
    heroLocationTitle.textContent = heroSlides[index].title;
    heroLocationSubtitle.textContent = heroSlides[index].subtitle;
  }

  if (heroLocation) {
    heroLocation.className = "hero-location";
    if (heroSlides[index]?.captionClass) {
      heroLocation.classList.add(heroSlides[index].captionClass);
    }
  }
}

function rotateSlides() {
  if (slides.length <= 1) {
    return;
  }
  activeSlide = (activeSlide + 1) % slides.length;
  showSlide(activeSlide);
}

if (slides.length > 0) {
  showSlide(activeSlide);
  window.setInterval(rotateSlides, 5200);
}

function renderDestination(index, immediate = false) {
  if (!destinationFrame || !destinationStage || !destinationTitle || !destinationLocation || !destinationDescription) {
    return;
  }

  const destination = destinations[index];

  window.clearTimeout(destinationSwapTimeout);

  const applyDestination = () => {
    destinationFrame.classList.remove(...destinationImageClasses);
    destinationFrame.classList.add(destination.imageClass);
    destinationStage.classList.remove(...destinationImageClasses);
    destinationStage.classList.add(destination.imageClass);
    if (destinationStage instanceof HTMLAnchorElement) {
      destinationStage.href = destination.href || "#";
    }
    destinationTitle.textContent = destination.title;
    destinationLocation.textContent = destination.location;
    destinationDescription.textContent = destination.description;
  };

  if (immediate) {
    applyDestination();
    destinationFrame.classList.remove("is-fading");
    destinationStage.classList.remove("is-fading");
    return;
  }

  destinationFrame.classList.add("is-fading");
  destinationStage.classList.add("is-fading");

  destinationSwapTimeout = window.setTimeout(() => {
    applyDestination();
    destinationFrame.classList.remove("is-fading");
    destinationStage.classList.remove("is-fading");
  }, 90);
}

function showNextDestination(step) {
  if (isDestinationAnimating) {
    return;
  }

  isDestinationAnimating = true;
  activeDestination = (activeDestination + step + destinations.length) % destinations.length;
  renderDestination(activeDestination);
  window.setTimeout(() => {
    isDestinationAnimating = false;
  }, 220);
}

if (destinationStage) {
  renderDestination(activeDestination, true);
}

if (previousDestinationButton) {
  previousDestinationButton.addEventListener("click", () => showNextDestination(-1));
}

if (nextDestinationButton) {
  nextDestinationButton.addEventListener("click", () => showNextDestination(1));
}

function getWrappedCity(index) {
  return cities[(index + cities.length) % cities.length];
}

function renderCityCarousel(index) {
  if (!cityCarousel || cityCards.length === 0) {
    return;
  }

  const backdropClasses = cities.map((item) => item.backdropClass);
  const totalCities = cities.length;

  cityCarousel.classList.remove(...backdropClasses);
  cityCarousel.classList.add(getWrappedCity(index).backdropClass);

  cityCards.forEach((card, cardIndex) => {
    let offset = cardIndex - index;

    if (offset > totalCities / 2) {
      offset -= totalCities;
    }

    if (offset < -totalCities / 2) {
      offset += totalCities;
    }

    const clampedOffset = Math.max(-3, Math.min(3, offset));
    const absOffset = Math.abs(clampedOffset);
    const isVisible = absOffset <= 2;
    const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.9 : 0.78;
    const opacity = isVisible ? (absOffset === 0 ? 1 : absOffset === 1 ? 0.95 : 0.82) : 0;
    const saturation = absOffset === 0 ? 1 : absOffset === 1 ? 0.92 : 0.86;
    const zIndex = absOffset === 0 ? 5 : absOffset === 1 ? 4 : absOffset === 2 ? 3 : 0;

    card.style.setProperty("--offset", clampedOffset.toString());
    card.style.setProperty("--scale", scale.toString());
    card.style.setProperty("--opacity", opacity.toString());
    card.style.setProperty("--saturation", saturation.toString());
    card.style.setProperty("--z", zIndex.toString());
    card.classList.toggle("is-active", absOffset === 0);
    card.setAttribute("aria-hidden", isVisible ? "false" : "true");
  });
}

function showNextCity(step) {
  if (isCityAnimating) {
    return;
  }

  isCityAnimating = true;
  activeCity = (activeCity + step + cities.length) % cities.length;
  renderCityCarousel(activeCity);
  window.setTimeout(() => {
    isCityAnimating = false;
  }, 720);
}

if (cityCarousel) {
  renderCityCarousel(activeCity);
}

if (previousCityButton) {
  previousCityButton.addEventListener("click", () => showNextCity(-1));
}

if (nextCityButton) {
  nextCityButton.addEventListener("click", () => showNextCity(1));
}

function updateExploreScrollAnimation() {
  if (!exploreScroll || exploreSlides.length === 0) {
    return;
  }

  const rect = exploreScroll.getBoundingClientRect();
  const viewportHeight = window.innerHeight;
  const totalScrollable = Math.max(rect.height - viewportHeight, 1);
  const progress = Math.min(Math.max(-rect.top / totalScrollable, 0), 1);
  const transitionCount = Math.max(exploreSlides.length - 1, 1);
  const phaseProgress = progress * transitionCount;

  exploreScroll.classList.toggle("is-active", progress > 0 && progress < 1);

  exploreSlides.forEach((slide, index) => {
    const card = slide.querySelector(".explore-slide-card");

    if (index === 0) {
      slide.style.transform = "translate3d(0, 0%, 0)";
      slide.classList.add("is-visible");
      if (card) {
        card.style.setProperty("--explore-card-shift", "0px");
        card.style.setProperty("--explore-card-opacity", "1");
      }
      return;
    }

    const relativePhase = phaseProgress - (index - 1);
    const localProgress = Math.min(Math.max(relativePhase / 1.08, 0), 1);
    const easedProgress = localProgress * localProgress * (3 - 2 * localProgress);
    const translateValue = 108 - easedProgress * 108;

    slide.style.transform = `translate3d(0, ${translateValue}%, 0)`;
    slide.classList.toggle("is-visible", localProgress > 0);

    if (card) {
      const cardLift = 28 - easedProgress * 28;
      const cardOpacity = 0.66 + easedProgress * 0.34;
      card.style.setProperty("--explore-card-shift", `${cardLift}px`);
      card.style.setProperty("--explore-card-opacity", cardOpacity.toString());
    }
  });
}

if (exploreScroll) {
  updateExploreScrollAnimation();
  window.addEventListener("scroll", updateExploreScrollAnimation, { passive: true });
  window.addEventListener("resize", updateExploreScrollAnimation);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  }
);

revealItems.forEach((item) => observer.observe(item));
