const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const inquiryForm = document.querySelector("#inquiry-form");
const formStatus = document.querySelector("#form-status");

// Replace this sample address with the studio's real booking email.
const inquiryEmail = "hello@yourstudio.com";

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryNav.classList.toggle("is-open", !isExpanded);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    });
  });
}

if (inquiryForm && formStatus) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!inquiryForm.reportValidity()) {
      return;
    }

    const fields = new FormData(inquiryForm);
    const subject = `Wedding lighting enquiry — ${fields.get("name")}`;
    const message = [
      `Name: ${fields.get("name")}`,
      `Email: ${fields.get("email")}`,
      `Event: ${fields.get("event")}`,
      `Date: ${fields.get("date") || "Not set yet"}`,
      `Venue / location: ${fields.get("location") || "Not set yet"}`,
      "",
      "A little more about the plans:",
      fields.get("message") || "No additional details yet.",
    ].join("\n");

    formStatus.textContent = "Your email app should open with the enquiry ready to review and send.";
    window.location.href = `mailto:${inquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  });
}

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  });
}
