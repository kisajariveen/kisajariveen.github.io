// Hamburger Menu Functionality
const hamburger = document.getElementById("hamburger")
const navLinks = document.querySelector(".nav-links")

// Toggle hamburger menu
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active")
  navLinks.classList.toggle("active")
})

// Close menu when clicking on a navigation link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active")
    navLinks.classList.remove("active")
  })
})

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
    hamburger.classList.remove("active")
    navLinks.classList.remove("active")
  }
})

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Add scroll effect to header
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header")
  if (window.scrollY > 100) {
    header.style.borderBottom = "3px solid rgb(0, 255, 255)";
  } else {
     header.style.borderBottom = "none";
  }
})

// Project card hover effects
document.querySelectorAll(".project-item").forEach((item) => {
  item.addEventListener("mouseenter", () => {
    item.style.transform = "translateY(-8px)"
  })

  item.addEventListener("mouseleave", () => {
    item.style.transform = "translateY(0)"
  })
})

// Add loading animation when page loads
window.addEventListener("load", () => {
  document.body.classList.add("loaded")
})

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe project items for scroll animations
document.addEventListener("DOMContentLoaded", () => {
  const projectItems = document.querySelectorAll(".project-item")
  projectItems.forEach((item, index) => {
    item.style.opacity = "0"
    item.style.transform = "translateY(30px)"
    item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`
    observer.observe(item)
  })
})


// Enable carousel only on large screens (≥1024px), grid otherwise.
  const root = document.querySelector('.embla');
  const viewport = root.querySelector('.embla__viewport');

  const mqLarge = window.matchMedia('(min-width: 1024px)');
  let embla, autoScroll;

  function mount() {
    if (!mqLarge.matches) {
      if (embla) { embla.destroy(); embla = null; }
      return;
    }
    if (!embla) {
      autoScroll = EmblaCarouselAutoScroll({
        speed: 2.4,
        startDelay: 0,
        stopOnInteraction: false,
        stopOnMouseEnter: true // ✅ pause when hovered
      });

      embla = EmblaCarousel(viewport, {
        loop: true,
        align: 'start',
        dragFree: true,
        slidesToScroll: 1,
      }, [autoScroll]);
    }
  }

  mqLarge.addEventListener('change', () => {
    if (embla) { embla.destroy(); embla = null; }
    mount();
  });

  // Resume autoplay after tab visibility changes
  document.addEventListener('visibilitychange', () => {
    if (!embla || !autoScroll) return;
    if (!document.hidden && autoScroll.play) autoScroll.play();
  });

  mount();