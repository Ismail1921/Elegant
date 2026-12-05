const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("primary-navigation");

function closeMenu() {
  if (!menuToggle || !navigation) return;
  navigation.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!navigation.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const slides = Array.from(document.querySelectorAll(".hero-slide"));
const dots = Array.from(document.querySelectorAll(".slider-dot"));
const slider = document.querySelector(".hero-slider");
let activeSlide = 0;
let sliderTimer;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function showSlide(index) {
  if (!slides.length) return;
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === activeSlide;
    slide.classList.toggle("is-active", isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
  });
  dots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeSlide;
    dot.classList.toggle("is-active", isActive);
    if (isActive) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
}

function stopSlider() {
  window.clearInterval(sliderTimer);
}

function startSlider() {
  stopSlider();
  if (slides.length < 2 || reducedMotion.matches || document.hidden) return;
  sliderTimer = window.setInterval(() => showSlide(activeSlide + 1), 6000);
}

document.querySelector(".slider-prev")?.addEventListener("click", () => {
  showSlide(activeSlide - 1);
  startSlider();
});
document.querySelector(".slider-next")?.addEventListener("click", () => {
  showSlide(activeSlide + 1);
  startSlider();
});
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
    startSlider();
  });
});
slider?.addEventListener("mouseenter", stopSlider);
slider?.addEventListener("mouseleave", startSlider);
slider?.addEventListener("focusin", stopSlider);
slider?.addEventListener("focusout", startSlider);
document.addEventListener("visibilitychange", startSlider);
reducedMotion.addEventListener?.("change", startSlider);
startSlider();

const toast = document.querySelector(".toast-message");
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

let cartCount = 0;
const cartCountLabel = document.querySelector(".cart-count");
document.querySelectorAll(".add-cart").forEach((button) => {
  button.addEventListener("click", () => {
    cartCount += 1;
    if (cartCountLabel) cartCountLabel.textContent = String(cartCount);
    showToast(`${button.dataset.product || "Item"} added to your bag`);
  });
});

document.querySelectorAll(".wishlist").forEach((button) => {
  button.addEventListener("click", () => {
    const isSaved = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(isSaved));
    const productName = button.getAttribute("aria-label")?.replace(/^Add | to wishlist$/g, "") || "Item";
    showToast(isSaved ? `${productName} saved to your wishlist` : `${productName} removed from your wishlist`);
  });
});

document.querySelector(".cart-button")?.addEventListener("click", () => {
  showToast(cartCount ? `Your bag has ${cartCount} ${cartCount === 1 ? "item" : "items"}` : "Your bag is waiting for something lovely");
});

const newsletterForm = document.querySelector(".newsletter-form");
const formFeedback = document.querySelector(".form-feedback");
newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!newsletterForm.reportValidity()) return;
  if (formFeedback) {
    formFeedback.textContent = "Thanks for your interest — newsletter signup isn't connected yet.";
  }
  newsletterForm.reset();
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
