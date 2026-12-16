// =========================================================
// Ember Roasters landing page: all interactive behaviour
// =========================================================

// ---------- 1. Navbar: add a background once the user scrolls ----------
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  // classList.toggle(name, condition) adds the class if condition is true, removes it if false
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// ---------- 2. Mobile menu (hamburger) ----------
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
  hamburger.classList.toggle("open", open);
  navLinks.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", open); // tells screen readers if menu is open
}

hamburger.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("open"));
});

// Close the menu after a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// ---------- 3. Menu data + filter tabs ----------
// Keeping data in an array means a client can add items without touching the HTML.
const menuItems = [
  { name: "Espresso", desc: "Double shot, house blend", price: 3.0, type: "hot" },
  { name: "Flat White", desc: "Silky microfoam, double ristretto", price: 4.25, type: "hot" },
  { name: "Oat Latte", desc: "Our most popular drink", price: 4.75, type: "hot" },
  { name: "Pour Over", desc: "Single origin, rotating weekly", price: 5.0, type: "hot" },
  { name: "Cold Brew", desc: "Steeped 18 hours, smooth & bold", price: 4.5, type: "cold" },
  { name: "Iced Honey Latte", desc: "Local honey, cinnamon, oat milk", price: 5.25, type: "cold" },
  { name: "Butter Croissant", desc: "Baked fresh every morning", price: 3.5, type: "food" },
  { name: "Avocado Toast", desc: "Sourdough, chili flakes, lime", price: 8.0, type: "food" },
];

const menuGrid = document.getElementById("menuGrid");
const tabs = document.querySelectorAll(".tab");

function renderMenu(filter) {
  // Keep only items matching the selected tab ("all" shows everything)
  const visible = menuItems.filter((item) => filter === "all" || item.type === filter);

  // Build one HTML string per item, then join them together
  menuGrid.innerHTML = visible
    .map(
      (item, i) => `
      <div class="menu-item" style="animation-delay:${i * 50}ms">
        <div>
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
        </div>
        <span class="price">$${item.price.toFixed(2)}</span>
      </div>`
    )
    .join("");
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderMenu(tab.dataset.filter); // dataset.filter reads the data-filter attribute
  });
});

renderMenu("all"); // show everything on first load

// ---------- 4. Reveal sections when they scroll into view ----------
// IntersectionObserver tells us when an element enters the screen (better than scroll events).
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target); // animate only once
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ---------- 5. Animated number counters ----------
function animateCounter(el) {
  const target = Number(el.dataset.target);
  const duration = 1500; // ms
  const start = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // "ease-out" so it slows near the end
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}
document.querySelectorAll(".counter").forEach(animateCounter);

// ---------- 6. Testimonial slider (auto-plays, click dots to jump) ----------
const slides = document.getElementById("slides");
const dotsBox = document.getElementById("dots");
const slideCount = slides.children.length;
let current = 0;
let timer;

// Create one dot button per slide
for (let i = 0; i < slideCount; i++) {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.setAttribute("aria-label", `Show review ${i + 1}`);
  dot.addEventListener("click", () => {
    goTo(i);
    restartTimer();
  });
  dotsBox.appendChild(dot);
}

function goTo(index) {
  current = index;
  slides.style.transform = `translateX(-${index * 100}%)`;
  [...dotsBox.children].forEach((d, i) => d.classList.toggle("active", i === index));
}

function restartTimer() {
  clearInterval(timer);
  timer = setInterval(() => goTo((current + 1) % slideCount), 5000);
}

goTo(0);
restartTimer();

// ---------- 7. Contact form validation ----------
const form = document.getElementById("contactForm");
const successMsg = document.getElementById("formSuccess");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

function showError(input, message) {
  const field = input.parentElement;
  field.classList.toggle("invalid", Boolean(message));
  field.querySelector(".error").textContent = message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  successMsg.textContent = "";

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // simple "something@something.something" check

  let valid = true;

  if (name.length < 2) { showError(nameInput, "Please enter your name."); valid = false; }
  else showError(nameInput, "");

  if (!emailPattern.test(email)) { showError(emailInput, "Please enter a valid email."); valid = false; }
  else showError(emailInput, "");

  if (message.length < 10) { showError(messageInput, "Message should be at least 10 characters."); valid = false; }
  else showError(messageInput, "");

  if (!valid) return;

  // In a real client project you would send the data to a service like Formspree or EmailJS here.
  successMsg.textContent = `Thanks, ${name}! We'll get back to you soon.`;
  form.reset();
});

// ---------- 8. Footer year (never goes out of date) ----------
document.getElementById("year").textContent = new Date().getFullYear();
