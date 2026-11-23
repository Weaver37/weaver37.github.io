// DOM Elements (will be initialized after DOM loads)
let themeToggle,
  hamburger,
  navMenu,
  navLinks,
  contactModal,
  openModalBtn,
  closeModalBtn,
  contactForm;

// Theme Management
class ThemeManager {
  constructor() {
    this.currentTheme = localStorage.getItem("theme") || "dark";
    this.init();
  }

  init() {
    this.setTheme(this.currentTheme);
    this.bindEvents();
  }

  setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    this.currentTheme = theme;
    localStorage.setItem("theme", theme);
  }

  toggleTheme() {
    const newTheme = this.currentTheme === "light" ? "dark" : "light";
    this.setTheme(newTheme);
  }

  bindEvents() {
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", () => this.toggleTheme());
    }
  }
}

// Mobile Navigation
class MobileNav {
  constructor() {
    this.isOpen = false;
    this.init();
  }

  init() {
    this.hamburger = document.querySelector(".hamburger");
    this.navMenu = document.querySelector(".nav-menu");
    this.navLinks = document.querySelectorAll(".nav-link");
    this.bindEvents();
  }

  toggle() {
    this.isOpen = !this.isOpen;
    this.navMenu.classList.toggle("active");
    this.animateHamburger();
  }

  close() {
    this.isOpen = false;
    this.navMenu.classList.remove("active");
    this.animateHamburger();
  }

  animateHamburger() {
    if (!this.hamburger) return;
    this.hamburger.setAttribute("aria-expanded", String(this.isOpen));
    const bars = this.hamburger.querySelectorAll(".bar");
    if (this.isOpen) {
      bars[0].style.transform = "rotate(-45deg) translate(-5px, 6px)";
      bars[1].style.opacity = "0";
      bars[2].style.transform = "rotate(45deg) translate(-5px, -6px)";
    } else {
      bars[0].style.transform = "none";
      bars[1].style.opacity = "1";
      bars[2].style.transform = "none";
    }
  }

  bindEvents() {
    if (this.hamburger) {
      this.hamburger.addEventListener("click", () => this.toggle());
    }

    // Close menu when clicking on nav links
    this.navLinks.forEach((link) => {
      link.addEventListener("click", () => this.close());
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (
        !this.navMenu?.contains(e.target) &&
        !this.hamburger?.contains(e.target)
      ) {
        this.close();
      }
    });

    // Escape closes the menu and hands focus back to the button
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.isOpen) {
        this.close();
        this.hamburger?.focus();
      }
    });
  }
}

// Smooth Scrolling
class SmoothScroll {
  constructor() {
    this.init();
  }

  init() {
    this.bindEvents();
  }

  scrollTo(target) {
    const element = document.querySelector(target);
    if (element) {
      const offsetTop = element.offsetTop - 70; // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  }

  bindEvents() {
    // Handle navigation links
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = link.getAttribute("href");
        this.scrollTo(target);
      });
    });
  }
}

// Scroll Animations
class ScrollAnimations {
  constructor() {
    this.elements = document.querySelectorAll(".scroll-animate");
    this.init();
  }

  init() {
    this.setupObserver();
  }

  setupObserver() {
    const options = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate");
        }
      });
    }, options);

    this.elements.forEach((el) => {
      this.observer.observe(el);
    });
  }
}

// Cursor Spotlight on Cards
class SpotlightCards {
  constructor() {
    this.cards = document.querySelectorAll(".spotlight-card");
    this.init();
  }

  init() {
    // Decorative only: skip on touch devices and for reduced-motion users
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!this.cards.length || !finePointer || reducedMotion) return;
    this.bindEvents();
  }

  bindEvents() {
    this.cards.forEach((card) => {
      let frame = null;
      card.addEventListener("pointermove", (e) => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = null;
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
          card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        });
      });
    });
  }
}

// Navbar Scroll Effect
class NavbarScroll {
  constructor() {
    this.navbar = document.querySelector(".navbar");
    this.init();
  }

  init() {
    this.bindEvents();
  }

  updateNavbar() {
    // Styling lives in CSS (.navbar.scrolled) so both themes work automatically
    this.navbar.classList.toggle("scrolled", window.scrollY > 20);
  }

  bindEvents() {
    window.addEventListener("scroll", () => this.updateNavbar(), {
      passive: true,
    });
    this.updateNavbar();
  }
}

// Contact Modal Handler
class ContactModal {
  constructor() {
    this.modal = document.getElementById("contactModal");
    this.openBtns = document.querySelectorAll(".open-contact-modal");
    this.closeBtn = document.querySelector(".close-modal");
    this.form = document.getElementById("contactForm");
    this.init();
  }

  init() {
    if (this.modal && this.openBtns.length && this.closeBtn && this.form) {
      this.bindModalEvents();
    }
  }

  open() {
    this.opener = document.activeElement;
    this.modal.classList.add("active");
    document.body.style.overflow = "hidden";
    const firstInput = this.form.querySelector("input");
    if (firstInput) {
      firstInput.focus();
    }
  }

  close() {
    if (!this.modal.classList.contains("active")) return;
    this.modal.classList.remove("active");
    document.body.style.overflow = "";
    // Hand focus back to whatever opened the dialog
    this.opener?.focus?.();
    this.opener = null;
  }

  // Keep Tab and Shift+Tab inside the open dialog
  trapFocus(e) {
    if (e.key !== "Tab") return;
    const focusable = [
      ...this.modal.querySelectorAll("input, textarea, button, a[href]"),
    ].filter((el) => !el.disabled);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  bindModalEvents() {
    this.openBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        this.open();
      });
    });

    if (this.closeBtn) {
      this.closeBtn.addEventListener("click", () => this.close());
    }

    this.modal.addEventListener("keydown", (e) => this.trapFocus(e));

    // Close on background click
    if (this.modal) {
      this.modal.addEventListener("click", (e) => {
        if (e.target === this.modal) {
          this.close();
        }
      });
    }

    // Close on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.modal?.classList.contains("active")) {
        this.close();
      }
    });
  }
}

// Contact Form Handler
class ContactForm {
  constructor(modal) {
    this.form = document.getElementById("contactForm");
    this.modal = modal;
    this.lastSubmissionTime = 0;
    this.submissionCount = 0;
    this.rateLimitWindow = 60000; // 1 minute
    this.maxSubmissions = 3; // Max 3 submissions per minute
    this.init();
  }

  init() {
    if (this.form) {
      this.bindEvents();
    }
  }

  async handleSubmit(e) {
    e.preventDefault();

    // Rate limiting check
    if (!this.checkRateLimit()) {
      this.showRateLimitError();
      return;
    }

    // Input validation and sanitization
    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData);

    if (!this.validateInput(data)) {
      this.showValidationError();
      return;
    }

    // Show loading state
    const submitBtn = this.form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
      // Send email using EmailJS
      await this.sendEmail(data);
      this.updateRateLimit();
      this.showSuccess();
      this.form.reset();
    } catch (error) {
      console.error("Email sending failed:", error);
      this.showError();
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  }

  async sendEmail(data) {
    // EmailJS configuration - you need to create a template in EmailJS dashboard
    const SERVICE_ID = "service_xbu3fj7"; // Your EmailJS service ID
    const TEMPLATE_ID = "template_ly8mzkn"; // Replace with your EmailJS template ID
    const PUBLIC_KEY = "xeI85NfU_pVidToc6"; // Your public key is already in HTML

    const templateParams = {
      from_name: data.name,
      from_email: data.email,
      subject: data.subject,
      message: data.message,
    };

    return emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
  }

  checkRateLimit() {
    const now = Date.now();

    // Reset counter if window has passed
    if (now - this.lastSubmissionTime > this.rateLimitWindow) {
      this.submissionCount = 0;
    }

    return this.submissionCount < this.maxSubmissions;
  }

  updateRateLimit() {
    const now = Date.now();

    if (now - this.lastSubmissionTime > this.rateLimitWindow) {
      this.submissionCount = 1;
    } else {
      this.submissionCount++;
    }

    this.lastSubmissionTime = now;
  }

  validateInput(data) {
    // Check for required fields
    if (!data.name || !data.email || !data.subject || !data.message) {
      return false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return false;
    }

    // Length validation
    if (
      data.name.length > 100 ||
      data.subject.length > 200 ||
      data.message.length > 2000
    ) {
      return false;
    }

    // Spam detection - check for suspicious patterns. Kept narrow on purpose:
    // a real buyer may paste their site and a LinkedIn link, or write
    // ordinary words like "winner".
    const spamPatterns = [
      /https?:\/\/[^\s]+/gi, // URLs
      /\b(viagra|casino|lottery|click here|free money)\b/i,
      /(.)\1{10,}/, // Repeated characters
    ];

    const fullText =
      `${data.name} ${data.subject} ${data.message}`.toLowerCase();

    // Check for URLs (allow 3 max)
    const urlMatches = fullText.match(spamPatterns[0]);
    if (urlMatches && urlMatches.length > 3) {
      return false;
    }

    // Check for spam keywords
    if (spamPatterns[1].test(fullText)) {
      return false;
    }

    // Check for repeated characters
    if (spamPatterns[2].test(fullText)) {
      return false;
    }

    return true;
  }

  showRateLimitError() {
    this.showMessage(
      "Too many submissions. Please wait a minute before trying again.",
      "error"
    );
  }

  showValidationError() {
    this.showMessage(
      "That didn't go through. Please check each field, or email giulio@weaver37.com directly.",
      "error"
    );
  }

  async simulateSubmission(data) {
    // Keep this as fallback - remove when EmailJS is fully configured
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Form submitted:", data);
        resolve();
      }, 1000);
    });
  }

  showSuccess() {
    this.showMessage(
      "Sent. I’ll reply by email to set up a call.",
      "success"
    );
  }

  showError() {
    this.showMessage(
      "Sorry, your message didn't send. Please try again, or email giulio@weaver37.com directly.",
      "error"
    );
  }

  showMessage(text, type) {
    // Remove existing toast messages
    const existingToast = document.querySelector(".toast-message");
    if (existingToast) {
      existingToast.remove();
    }

    // Create toast container if it doesn't exist
    let toastContainer = document.querySelector(".toast-container");
    if (!toastContainer) {
      toastContainer = document.createElement("div");
      toastContainer.className = "toast-container";
      toastContainer.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                pointer-events: none;
            `;
      document.body.appendChild(toastContainer);
    }

    // Create toast message
    const toast = document.createElement("div");
    toast.className = `toast-message ${type}`;
    // Announce the result to screen readers
    toast.setAttribute("role", type === "error" ? "alert" : "status");
    toast.textContent = text;
    toast.style.cssText = `
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            font-weight: 500;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
            transform: translateX(100%);
            transition: transform 0.3s ease-in-out;
            pointer-events: auto;
            max-width: 400px;
            ${
              type === "success"
                ? "background: #d1fae5; color: #065f46; border: 1px solid #a7f3d0;"
                : "background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5;"
            }
        `;

    toastContainer.appendChild(toast);

    // Animate in
    setTimeout(() => {
      toast.style.transform = "translateX(0)";
    }, 10);

    // Auto-remove after 4 seconds
    setTimeout(() => {
      toast.style.transform = "translateX(100%)";
      setTimeout(() => {
        if (toast.parentNode) {
          toast.remove();
        }
      }, 300);
    }, 4000);

    // Close modal after successful submission
    if (type === "success" && this.modal) {
      setTimeout(() => {
        this.modal.close();
      }, 2000);
    }
  }

  bindEvents() {
    this.form.addEventListener("submit", (e) => this.handleSubmit(e));
  }
}

// Performance Optimization
class PerformanceOptimizer {
  constructor() {
    this.init();
  }

  init() {
    this.lazyLoadImages();
    this.optimizeScrollEvents();
  }

  lazyLoadImages() {
    const images = document.querySelectorAll("img[data-src]");

    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach((img) => imageObserver.observe(img));
  }

  optimizeScrollEvents() {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          // Scroll-based animations go here
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
  }
}

// Initialize all components when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize DOM elements
  themeToggle = document.getElementById("theme-toggle");
  hamburger = document.querySelector(".hamburger");
  navMenu = document.querySelector(".nav-menu");
  navLinks = document.querySelectorAll(".nav-link");
  contactModal = document.getElementById("contactModal");
  openModalBtn = document.querySelector(".open-contact-modal");
  closeModalBtn = document.querySelector(".close-modal");
  contactForm = document.getElementById("contactForm");

  // Initialize all components
  new ThemeManager();
  new MobileNav();
  new SmoothScroll();
  new ScrollAnimations();
  new SpotlightCards();
  new NavbarScroll();

  // Initialize modal and form together
  const modal = new ContactModal();
  new ContactForm(modal);

  new PerformanceOptimizer();
  // Hero entrance animation is pure CSS (.hero-line / riseIn in styles.css)
});

// Smooth scroll polyfill for older browsers
if (!("scrollBehavior" in document.documentElement.style)) {
  const smoothScrollPolyfill = document.createElement("script");
  smoothScrollPolyfill.src =
    "https://cdn.jsdelivr.net/gh/iamdustan/smoothscroll@master/src/smoothscroll.js";
  document.head.appendChild(smoothScrollPolyfill);
}

// Export for potential module usage
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    ThemeManager,
    MobileNav,
    SmoothScroll,
    ScrollAnimations,
    ContactForm,
    ContactModal,
  };
}
