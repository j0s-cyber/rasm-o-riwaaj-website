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
const submitButton = inquiryForm.querySelector('button[type="submit"]');
const submitButtonMarkup = submitButton.innerHTML;

inquiryForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!inquiryForm.reportValidity()) return;

  submitButton.disabled = true;
  submitButton.textContent = "Sending…";
  formMessage.textContent = "Sending your enquiry…";

  try {
    const response = await fetch(inquiryForm.action, {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(Object.fromEntries(new FormData(inquiryForm).entries())),
    });
    const result = await response.json();
    if (!response.ok || result.success === false || result.success === "false") {
      throw new Error(result.message || "The form service could not accept this enquiry.");
    }

    inquiryForm.reset();
    formMessage.textContent = "Thanks — your enquiry was sent. For a first submission, check your inbox and spam folder for FormSubmit’s confirmation email.";
  } catch (error) {
    console.error("Unable to confirm delivery of the website enquiry.", error);
    formMessage.textContent = "We couldn’t confirm delivery. Please use the direct email link below.";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = submitButtonMarkup;
  }
});
