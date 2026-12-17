const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  nav.classList.toggle("open", !isOpen);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const inquiryForm = document.querySelector("#inquiry-form");
const formMessage = document.querySelector("#form-message");
inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!inquiryForm.reportValidity()) return;

  const enquiry = Object.fromEntries(new FormData(inquiryForm).entries());
  const subject = `Rasm-O-Riwaaj enquiry: ${enquiry.eventType || "Celebration"}`;
  const body = [
    "Hello Rasm-O-Riwaaj,",
    "",
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Celebration: ${enquiry.eventType}`,
    `Date: ${enquiry.eventDate || "Not specified"}`,
    "",
    "Event details:",
    enquiry.message || "Not specified",
  ].join("\n");

  formMessage.textContent = "Your email app should open with the enquiry ready. Review it and tap Send.";
  window.location.href = `mailto:roshanalimbbs@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
