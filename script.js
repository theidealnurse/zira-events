// Zira WhatsApp number
// Country code and number only: no +, spaces or dashes.

const ZIRA_WHATSAPP = "2347056790153";

document.getElementById("year").textContent =
  new Date().getFullYear();

// Preselect event type when a service link is clicked.

document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("service").value =
      link.dataset.service;
  });
});

// Capture campaign attribution from landing-page URL.

const params = new URLSearchParams(window.location.search);

const campaignSource = params.get("utm_source");
const campaignMedium = params.get("utm_medium");
const campaignName = params.get("utm_campaign");

const sourceField = document.getElementById("source");

if (campaignSource) {
  const sourceMap = {
    x: "X / Twitter",
    twitter: "X / Twitter",
    instagram: "Instagram",
    whatsapp: "WhatsApp",
    referral: "Referral",
    google: "Google / Search"
  };

  sourceField.value =
    sourceMap[campaignSource.toLowerCase()] || "Other";
}

// Send enquiry to WhatsApp.

document.getElementById("enquiryForm")
  .addEventListener("submit", function(event) {

    event.preventDefault();

    const status = document.getElementById("formStatus");

    if (!/^\d{10,15}$/.test(ZIRA_WHATSAPP)) {
      status.textContent =
        "Something isn’t set up correctly on our side. Please reach us directly on WhatsApp: +234 705 679 0153.";
      return;
    }

    const submitButton = this.querySelector(".submit-button");

    submitButton.disabled = true;
    submitButton.textContent = "Opening WhatsApp…";

    const data = new FormData(this);

    const message = `
ZIRA EVENTS - NEW ENQUIRY

Name: ${data.get("name")}
Phone: ${data.get("phone")}
Email: ${data.get("email") || "Not provided"}

Event type: ${data.get("service")}
Event date: ${data.get("date") || "Not decided"}
Location: ${data.get("location")}
Guest count: ${data.get("guests") || "Not specified"}
Budget: ${data.get("budget") || "Not specified"}

Event idea:
${data.get("details") || "Not provided"}

How they found us: ${data.get("source") || "Not specified"}

Campaign source: ${campaignSource || "Direct / Unknown"}
Campaign medium: ${campaignMedium || "Not specified"}
Campaign name: ${campaignName || "Not specified"}
    `.trim();

    const whatsappURL =
      `https://wa.me/${ZIRA_WHATSAPP}?text=${encodeURIComponent(message)}`;

    const newWindow = window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

    if (!newWindow) {
      window.location.href = whatsappURL;
    }

    status.textContent =
      "Opening WhatsApp with your enquiry. If nothing happens, message us directly at +234 705 679 0153.";

    setTimeout(() => {
      submitButton.disabled = false;
      submitButton.textContent = "Send your enquiry via WhatsApp";
    }, 3000);

  });

