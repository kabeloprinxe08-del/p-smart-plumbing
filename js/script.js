
"use strict";

/* =====================================================
   P.SMART PLUMBING & CONSTRUCTION
   MAIN WEBSITE JAVASCRIPT
   ===================================================== */


/* BUSINESS SETTINGS */

const WHATSAPP_NUMBER = "27815975999";
const BUSINESS_EMAIL = "YOUR_BUSINESS_EMAIL@example.com";


/* =====================================================
   MOBILE NAVIGATION
   ===================================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });

}


/* =====================================================
   COPYRIGHT YEAR
   ===================================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =====================================================
   WHATSAPP LINKS
   ===================================================== */

function createWhatsAppURL(message) {

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

}


// Floating WhatsApp button

const whatsappFloat = document.getElementById("whatsappFloat");

if (whatsappFloat) {

    whatsappFloat.href = createWhatsAppURL(
        "Hi P.Smart Plumbing & Construction, I need help with a plumbing or construction enquiry."
    );

}


/* =====================================================
   CONTACT FORM / INSTANT QUOTE REQUEST
   ===================================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const emailFallback = document.getElementById("emailFallback");
    const honeypot = document.getElementById("website");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Basic anti-spam honeypot check.
        if (honeypot && honeypot.value.trim() !== "") {
            return;
        }

        // Prevent invalid HTML form submissions.
        if (!contactForm.reportValidity()) {
            return;
        }

        // Read customer details.
        const name = document.getElementById("fullName")?.value.trim() || "";
        const phone = document.getElementById("phone")?.value.trim() || "";
        const suburb = document.getElementById("location")?.value.trim() || "";
        const service = document.getElementById("service")?.value || "";
        const details = document.getElementById("message")?.value.trim() || "";

        // Check required information.
        if (!name || !phone || !suburb || !service || !details) {

            alert("Please complete all the required fields.");
            return;

        }

        // Basic phone validation.
        const phoneDigits = phone.replace(/\D/g, "");

        if (phoneDigits.length < 7 || phoneDigits.length > 15) {

            alert("Please enter a valid phone number.");
            return;

        }

        // Check reasonable message length.
        if (details.length < 5) {

            alert("Please provide a little more information about the job.");
            return;

        }

        // Build WhatsApp enquiry.
        const enquiryMessage = [
            "HELLO P.SMART PLUMBING & CONSTRUCTION",
            "",
            "I would like to request a quote or assistance.",
            "",
            "CUSTOMER DETAILS",
            `Name: ${name}`,
            `Phone: ${phone}`,
            `Suburb: ${suburb}`,
            "",
            "SERVICE REQUIRED",
            service,
            "",
            "JOB DETAILS",
            details,
            "",
            "Please contact me regarding this enquiry.",
            "Thank you."
        ].join("\n");

        const whatsappURL = createWhatsAppURL(enquiryMessage);

        // Prepare email fallback.
        const validEmail =
            BUSINESS_EMAIL &&
            BUSINESS_EMAIL !== "YOUR_BUSINESS_EMAIL@example.com" &&
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(BUSINESS_EMAIL);

        if (emailFallback) {

            emailFallback.replaceChildren();
            emailFallback.hidden = false;

            if (validEmail) {

                const emailLink = document.createElement("a");

                emailLink.href =
                    `mailto:${BUSINESS_EMAIL}` +
                    `?subject=${encodeURIComponent("New Website Enquiry - " + service)}` +
                    `&body=${encodeURIComponent(enquiryMessage)}`;

                emailLink.textContent = "Send your enquiry by email instead.";

                emailFallback.append(
                    document.createTextNode("Can't use WhatsApp? "),
                    emailLink
                );

            } else {

                emailFallback.textContent =
                    "Email fallback is not configured yet. Please use WhatsApp.";

            }

        }

        // Open WhatsApp directly.
        // The submit event is a user interaction, allowing popup permission.
        window.location.assign(whatsappURL);

    });

}


/* =====================================================
   SCROLL REVEAL ANIMATIONS
   ===================================================== */

const revealElements = document.querySelectorAll(
    ".intro, .services, .service-card, .reviews, .contact, " +
    ".contact-form-section, .trust-section, .trust-card, " +
    ".projects, .gallery-card"
);

const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {

    const observer = new IntersectionObserver((entries, observerInstance) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");
                observerInstance.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {

        element.classList.add("reveal");
        observer.observe(element);

    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}
