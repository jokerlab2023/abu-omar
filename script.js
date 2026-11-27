const WHATSAPP_NUMBER = "966566322105";

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.getElementById("current-year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "فتح القائمة" : "إغلاق القائمة");
  mobileMenu.classList.toggle("hidden", isExpanded);
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "فتح القائمة");
  });
});

document.querySelectorAll('a[href="#تواصل"]').forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const filterButtons = document.querySelectorAll("#gallery-filters button");
const galleryCards = document.querySelectorAll(".gallery-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("filter-active", active);
      item.classList.toggle("bg-cream", !active);
      item.classList.toggle("text-walnut-700", !active);
      item.setAttribute("aria-pressed", String(active));
    });
    galleryCards.forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const modal = document.getElementById("gallery-modal");
const modalImage = document.getElementById("modal-image");
const modalTitle = document.getElementById("modal-title");
const modalWood = document.getElementById("modal-wood");
const modalDescription = document.getElementById("modal-description");
const modalClose = document.getElementById("modal-close");
let lastFocusedElement = null;

function closeModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) lastFocusedElement.focus();
}

galleryCards.forEach((card) => {
  card.addEventListener("click", () => {
    lastFocusedElement = card;
    modalImage.src = card.dataset.image;
    modalImage.alt = card.querySelector("img").alt;
    modalTitle.textContent = card.dataset.title;
    modalWood.textContent = `نوع الخشب: ${card.dataset.wood}`;
    modalDescription.textContent = card.dataset.description;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("modal-open");
    modalClose.focus();
  });
});

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
});
document.getElementById("modal-cta").addEventListener("click", closeModal);

const quoteForm = document.getElementById("quote-form");
const formStatus = document.getElementById("form-status");

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!quoteForm.reportValidity()) return;

  const data = new FormData(quoteForm);
  const message = [
    "السلام عليكم أبو عمر، أرغب بطلب تسعيرة أو معاينة لمشروع أثاث وديكورات خشبية فاخرة.",
    `الاسم: ${data.get("name")}`,
    `رقم الجوال: ${data.get("phone")}`,
    `المدينة: ${data.get("city")}`,
    `نوع المشروع: ${data.get("project")}`,
    `التفاصيل: ${data.get("details") || "لا توجد تفاصيل إضافية حالياً."}`
  ].join("\n");

  formStatus.textContent = "تم تجهيز رسالتك. ستُفتح محادثة واتساب مباشرة مع أبو عمر؛ راجع الرسالة ثم أرسلها.";
  formStatus.classList.remove("hidden", "text-red-700");
  formStatus.classList.add("text-green-800");
  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
