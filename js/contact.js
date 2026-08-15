/**
 * ==========================================================================
 * Swagata Debnath — Personal Developer Portfolio
 * JavaScript Module: Contact Form & Interactions (contact.js)
 * ==========================================================================
 */

import { showToast } from "./animations.js";

/**
 * ==========================================================================
 * CONTACT FORM CONFIGURATION
 * ==========================================================================
 * Active Provider: FormSubmit (Direct AJAX delivery to your email without backend)
 * Receiver Email: itzofficial2025@gmail.com
 * 
 * First-Time Activation:
 * When you submit your first test message through this form, FormSubmit sends
 * a 1-time activation email to itzofficial2025@gmail.com.
 * Simply click "Activate Form" in that email once, and all future messages
 * will arrive directly in your inbox!
 * 
 * Alternative Providers (Formspree / EmailJS):
 * If you want to use Formspree, set PROVIDER = "formspree" and paste your endpoint.
 * If you want direct mailto only, set PROVIDER = "mailto".
 * ==========================================================================
 */
const CONFIG = {
  RECEIVER_EMAIL: "itzofficial2025@gmail.com",
  
  // Choose: "formsubmit" | "formspree" | "mailto"
  PROVIDER: "formsubmit",

  // Formspree Endpoint (if using Formspree)
  FORMSPREE_ENDPOINT: "https://formspree.io/f/YOUR_FORMSPREE_ID",
};

export function initContact() {
  const contactForm = document.getElementById("contact-form");
  const copyButtons = document.querySelectorAll(".copy-btn");

  // 1. Initialize Form Validation & Submit Listener
  if (contactForm) {
    contactForm.addEventListener("submit", handleFormSubmit);
    
    // Live validation on field blur and input
    const inputs = contactForm.querySelectorAll("input, textarea");
    inputs.forEach((input) => {
      input.addEventListener("blur", () => validateField(input));
      input.addEventListener("input", () => {
        if (input.classList.contains("invalid")) {
          validateField(input);
        }
      });
    });
  }

  // 2. Initialize Copy-to-Clipboard buttons
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const textToCopy = btn.getAttribute("data-copy");
      if (textToCopy) {
        copyToClipboard(textToCopy, btn);
      }
    });
  });
}

/**
 * Handles Contact Form Submission
 */
async function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const nameInput = form.querySelector("#name");
  const emailInput = form.querySelector("#email");
  const subjectInput = form.querySelector("#subject");
  const messageInput = form.querySelector("#message");
  const submitBtn = form.querySelector("#submit-btn");

  // Validate all fields
  const isNameValid = validateField(nameInput);
  const isEmailValid = validateField(emailInput);
  const isSubjectValid = validateField(subjectInput);
  const isMessageValid = validateField(messageInput);

  if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
    showToast("Please check the form for errors.", "error");
    return;
  }

  const formData = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    _subject: `[Portfolio] ${subjectInput.value.trim()}`,
    subject: subjectInput.value.trim(),
    message: messageInput.value.trim(),
    _captcha: "false",
    _template: "table",
  };

  // Update button state to loading
  const originalBtnContent = submitBtn ? submitBtn.innerHTML : "Send Message";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
        <path d="M12 2a10 10 0 0 1 10 10"></path>
      </svg>
      <span>Sending Message...</span>
    `;
  }

  try {
    if (CONFIG.PROVIDER === "formsubmit") {
      // Direct AJAX Submission via FormSubmit
      const response = await fetch(`https://formsubmit.co/ajax/${CONFIG.RECEIVER_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && (result.success === "true" || result.success === true || result.message)) {
        showToast("Message sent successfully! Thank you for reaching out.", "success", 5000);
        form.reset();
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } else if (CONFIG.PROVIDER === "formspree") {
      // Formspree Submission
      const response = await fetch(CONFIG.FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        showToast("Message sent successfully via Formspree!", "success", 5000);
        form.reset();
      } else {
        throw new Error("Formspree submission failed.");
      }
    } else {
      // Mailto Fallback
      triggerMailto(formData);
      showToast("Opening default mail client...", "info");
      form.reset();
    }
  } catch (error) {
    console.warn("Direct submission notice:", error);
    // Graceful fallback to mailto if network or adblocker interrupts AJAX
    showToast("Opening mail draft to ensure your message is sent...", "info");
    triggerMailto(formData);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnContent;
    }
  }
}

/**
 * Triggers mailto client with prefilled subject and body
 */
function triggerMailto(formData) {
  const mailtoUrl = `mailto:${encodeURIComponent(CONFIG.RECEIVER_EMAIL)}?subject=${encodeURIComponent(
    `[Portfolio Contact] ${formData.subject || "Inquiry"}`
  )}&body=${encodeURIComponent(
    `Hello Swagata,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\nSent from your portfolio website.`
  )}`;

  window.location.href = mailtoUrl;
}

/**
 * Validates an individual form field and displays inline error
 */
function validateField(field) {
  if (!field) return true;

  const value = field.value.trim();
  const errorMsgEl = field.parentElement.querySelector(".form-error-msg");
  let isValid = true;
  let errorText = "";

  if (!value) {
    isValid = false;
    errorText = "This field is required.";
  } else if (field.type === "email") {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      isValid = false;
      errorText = "Please enter a valid email address.";
    }
  }

  if (!isValid) {
    field.classList.add("invalid");
    if (errorMsgEl) {
      errorMsgEl.textContent = errorText;
      errorMsgEl.classList.add("visible");
    }
  } else {
    field.classList.remove("invalid");
    if (errorMsgEl) {
      errorMsgEl.textContent = "";
      errorMsgEl.classList.remove("visible");
    }
  }

  return isValid;
}

/**
 * Copies text to user clipboard with visual feedback
 */
async function copyToClipboard(text, btnElement) {
  try {
    await navigator.clipboard.writeText(text);
    const originalHtml = btnElement.innerHTML;
    btnElement.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      <span>Copied!</span>
    `;
    btnElement.style.color = "var(--accent-emerald)";
    showToast(`Copied to clipboard: ${text}`, "success");
    
    setTimeout(() => {
      btnElement.innerHTML = originalHtml;
      btnElement.style.color = "";
    }, 2200);
  } catch (err) {
    // Fallback for older environments
    const tempInput = document.createElement("input");
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
    showToast(`Copied: ${text}`, "success");
  }
}
