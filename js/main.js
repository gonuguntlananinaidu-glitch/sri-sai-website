/* =============================================
   Sri Sai Water Supply - Main JavaScript
   ============================================= */

// ============================================================
// CONFIGURATION - Edit these values to customize your business
// ============================================================
const CONFIG = {
  businessName: "Sri Sai",
  tagline: "Pure Water. Pure Life.",
  phone: "+91 6300907288",
  whatsapp: "916300907288",   // No + or spaces
  email: "naninaidusrisai@gmail.com",
  address: "123 Water Street, Blue Valley, City - 400001",
  hours: "Mon–Sat: 8am – 8pm",
  socialLinks: {
    facebook: "#",
    instagram: "#",
    twitter: "#",
    youtube: "#"
  }
};

// ============================================================
// INIT ON DOM READY
// ============================================================
document.addEventListener("DOMContentLoaded", function () {
  initNavbar();
  initScrollReveal();
  initScrollTop();
  initForms();
  setActiveNav();
  initCounters();
});

// ============================================================
// NAVBAR
// ============================================================
function initNavbar() {
  const navbar = document.querySelector(".navbar");
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  // Scroll effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Hamburger toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("open");
      navLinks.classList.toggle("open");
    });

    // Close menu on link click
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("open");
        navLinks.classList.remove("open");
      });
    });

    // Close on outside click
    document.addEventListener("click", (e) => {
      if (!navbar.contains(e.target)) {
        hamburger.classList.remove("open");
        navLinks.classList.remove("open");
      }
    });
  }
}

// ============================================================
// ACTIVE NAV LINK
// ============================================================
function setActiveNav() {
  const page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === page || (page === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
}

// ============================================================
// SCROLL REVEAL
// ============================================================
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("visible");
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
}

// ============================================================
// SCROLL TO TOP
// ============================================================
function initScrollTop() {
  const btn = document.createElement("button");
  btn.className = "scroll-top";
  btn.innerHTML = "↑";
  btn.setAttribute("aria-label", "Scroll to top");
  btn.title = "Back to top";
  document.body.appendChild(btn);

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ============================================================
// ANIMATED COUNTERS (Home page stats)
// ============================================================
function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current) + suffix;
        }, 25);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((c) => observer.observe(c));
}

// ============================================================
// PACKAGE TABS (Packages page)
// ============================================================
function initPackageTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;

      tabs.forEach((t) => t.classList.remove("active"));
      panels.forEach((p) => {
        p.style.display = "none";
        p.classList.remove("visible");
      });

      tab.classList.add("active");
      const panel = document.getElementById(target);
      if (panel) {
        panel.style.display = "grid";
        setTimeout(() => panel.classList.add("visible"), 10);
      }
    });
  });

  // Show first tab by default
  if (tabs[0]) tabs[0].click();
}

// ============================================================
// FORMS
// ============================================================
function initForms() {
  // Contact form
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", handleContactForm);
  }

  // Bulk order form
  const bulkForm = document.getElementById("bulkForm");
  if (bulkForm) {
    bulkForm.addEventListener("submit", handleBulkForm);
  }

  // Order form (packages page)
  const orderForm = document.getElementById("orderForm");
  if (orderForm) {
    orderForm.addEventListener("submit", handleOrderForm);
  }
}

function handleContactForm(e) {
  e.preventDefault();
  const name = e.target.querySelector('[name="name"]').value.trim();
  if (!name) return;
  showToast("✅", "Message Sent!", "We'll get back to you within 24 hours.");
  e.target.reset();
}

function handleBulkForm(e) {
  e.preventDefault();
  const name = e.target.querySelector('[name="name"]').value.trim();
  if (!name) return;
  showToast("🎉", "Quote Request Sent!", "Our team will contact you shortly with a custom quote.");
  e.target.reset();
}

function handleOrderForm(e) {
  e.preventDefault();
  showToast("💧", "Order Placed!", "Your subscription has been confirmed. We'll call to confirm delivery.");
  e.target.reset();
  document.getElementById("orderModal")?.classList.remove("open");
}

// ============================================================
// SUBSCRIBE / ORDER MODAL
// ============================================================
function openOrderModal(planName, price, cans) {
  const modal = document.getElementById("orderModal");
  if (!modal) return;

  document.getElementById("modal-plan").textContent = planName;
  document.getElementById("modal-price").textContent = "₹" + price + "/month";
  document.getElementById("modal-cans").textContent = cans + " cans/month";
  modal.classList.add("open");
}

function closeOrderModal() {
  const modal = document.getElementById("orderModal");
  if (modal) modal.classList.remove("open");
}

// Close modal on background click
document.addEventListener("click", (e) => {
  const modal = document.getElementById("orderModal");
  if (modal && e.target === modal) closeOrderModal();
});

// ============================================================
// WHATSAPP HELPERS
// ============================================================
function openWhatsApp(message) {
  const msg = message || "Hello! I'm interested in Sri Sai water delivery services.";
  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
}

function orderViaWhatsApp(plan, cans, price) {
  const msg = `Hello Sri Sai! 💧\n\nI'd like to subscribe to the *${plan}* plan.\n- Cans: ${cans} cans/month\n- Price: ₹${price}/month\n\nPlease confirm my subscription. Thank you!`;
  openWhatsApp(msg);
}

function bulkOrderWhatsApp() {
  const msg = `Hello Sri Sai! 🎉\n\nI need bulk water supply for my event. Please share pricing and availability.`;
  openWhatsApp(msg);
}

// ============================================================
// TOAST NOTIFICATION
// ============================================================
function showToast(icon, title, message) {
  // Remove existing toast
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <div class="toast-text">
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${message}</div>
    </div>
  `;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add("show"));
  });

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ============================================================
// CALL PHONE
// ============================================================
function callPhone() {
  window.location.href = `tel:${CONFIG.phone.replace(/\s/g, "")}`;
}

// ============================================================
// OPEN EMAIL CLIENT
// ============================================================
function openEmail(subject) {
  const sub = subject || "Water Supply Inquiry";
  window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(sub)}`;
}

// ============================================================
// SMOOTH SCROLL ANCHOR
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
