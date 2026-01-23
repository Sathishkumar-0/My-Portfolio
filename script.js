document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document
      .querySelector(link.getAttribute("href"))
      ?.scrollIntoView({ behavior: "smooth" });
  });
});
(function () {
  emailjs.init("XI8ZMGkOPglf3VK9A"); // PUBLIC KEY
})();

const form = document.getElementById("contact-form");
const statusMsg = document.getElementById("form-status");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  statusMsg.textContent = "Sending message...";
  statusMsg.style.color = "#22d3ee";

  emailjs
    .sendForm(
      "service_vrzh7mv", // SERVICE ID
      "template_ums0tss", // TEMPLATE ID
      this
    )
    .then(() => {
      statusMsg.textContent = "Message sent successfully! ✅";
      statusMsg.style.color = "#4ade80";
      form.reset();
    })
    .catch((error) => {
      statusMsg.textContent = "Failed to send message ❌";
      statusMsg.style.color = "#f87171";
      console.error("EmailJS Error:", error);
    });
});
