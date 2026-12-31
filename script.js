const year = document.querySelector("#year");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

const inquiryForm = document.querySelector("#project-inquiry");

if (inquiryForm instanceof HTMLFormElement) {
  const contactMethod = inquiryForm.querySelector("#contact-method");
  const contactValue = inquiryForm.querySelector("#contact-value");
  const contactValueLabel = inquiryForm.querySelector("#contact-value-label");
  const formStatus = inquiryForm.querySelector("#form-status");

  if (
    contactMethod instanceof HTMLSelectElement &&
    contactValue instanceof HTMLInputElement &&
    contactValueLabel instanceof HTMLSpanElement &&
    formStatus instanceof HTMLParagraphElement
  ) {
    contactMethod.addEventListener("change", () => {
      const isWhatsApp = contactMethod.value === "whatsapp";
      contactValue.value = "";
      contactValue.type = isWhatsApp ? "tel" : "email";
      contactValue.autocomplete = isWhatsApp ? "tel" : "email";
      contactValue.placeholder = isWhatsApp ? "+592 6XX XXXX" : "you@example.com";
      contactValueLabel.textContent = isWhatsApp
        ? "Your WhatsApp number (include country code)"
        : "Your email address";
    });

    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!inquiryForm.reportValidity()) return;

      const formData = new FormData(inquiryForm);
      const name = String(formData.get("name") ?? "").trim() || "Not provided";
      const method = String(formData.get("contactMethod") ?? "Email");
      const replyContact = String(formData.get("contactValue") ?? "").trim();
      const message = String(formData.get("message") ?? "").trim();
      const subject = encodeURIComponent("Portfolio project inquiry");
      const body = encodeURIComponent(
        `Name: ${name}\nPreferred contact: ${method}\nContact: ${replyContact}\n\nProject details:\n${message}`,
      );

      formStatus.textContent = "Opening your email app with your inquiry ready to send…";
      window.location.href = `mailto:ethon.marks@gmail.com?subject=${subject}&body=${body}`;
    });
  }
}
