/* ==========================================================================
   Shared Site Behavior (Navigation, Business Info Injection, Media Fallbacks,
   and Waitlist / Contact Form)
   You normally do not need to edit this file. Edit assets/site-config.js instead.
   ========================================================================== */

(function () {
  "use strict";

  var config = window.SITE_CONFIG || {};

  function isPlaceholder(value) {
    return typeof value !== "string" || value.trim() === "" || value.indexOf("[") === 0;
  }

  function applySiteConfig() {
    var nodes = document.querySelectorAll("[data-config]");
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-config");
      if (key && Object.prototype.hasOwnProperty.call(config, key)) {
        el.textContent = config[key];
      }
    });

    if (config.businessName) {
      document.title = document.title.replace("[BUSINESS NAME]", config.businessName);
    }

    var phoneLinks = document.querySelectorAll("[data-config-tel]");
    phoneLinks.forEach(function (link) {
      if (config.phone) {
        link.textContent = config.phone;
        if (!isPlaceholder(config.phone)) {
          var digits = config.phone.replace(/[^+\d]/g, "");
          if (digits) {
            link.setAttribute("href", "tel:" + digits);
          }
        }
      }
    });

    var emailLinks = document.querySelectorAll("[data-config-email]");
    emailLinks.forEach(function (link) {
      if (config.email) {
        link.textContent = config.email;
        if (!isPlaceholder(config.email)) {
          link.setAttribute("href", "mailto:" + config.email);
        }
      }
    });

    var facebookLinks = document.querySelectorAll("[data-config-facebook]");
    facebookLinks.forEach(function (link) {
      if (config.facebookUrl && !isPlaceholder(config.facebookUrl)) {
        link.setAttribute("href", config.facebookUrl);
      }
    });

    var yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function initMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.getElementById("primary-nav");
    if (!toggle || !menu) {
      return;
    }

    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      menu.classList.toggle("is-open", !expanded);
    });
  }

  function initOptionalMedia() {
    var images = document.querySelectorAll("img.optional-media");
    images.forEach(function (img) {
      var wrapper = img.closest(".media-placeholder");

      function markMissing() {
        img.hidden = true;
        if (wrapper) {
          wrapper.classList.add("is-missing");
        }
      }

      function markLoaded() {
        img.hidden = false;
        if (wrapper) {
          wrapper.classList.remove("is-missing");
          wrapper.classList.add("is-loaded");
        }
      }

      img.addEventListener("error", markMissing);
      img.addEventListener("load", markLoaded);

      if (img.complete) {
        if (img.naturalWidth === 0) {
          markMissing();
        } else {
          markLoaded();
        }
      }
    });
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) {
      return;
    }

    var spaceSelect = document.getElementById("vehicle-type");
    if (spaceSelect && window.location.search) {
      var params = new URLSearchParams(window.location.search);
      var preselected = params.get("space");
      if (preselected) {
        for (var i = 0; i < spaceSelect.options.length; i++) {
          if (spaceSelect.options[i].value === preselected) {
            spaceSelect.value = preselected;
            break;
          }
        }
      }
    }

    var recipientEmail = config.email || "";
    if (!isPlaceholder(recipientEmail)) {
      form.setAttribute("action", "mailto:" + recipientEmail);
    }

    var statusBox = document.getElementById("form-status");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = (document.getElementById("full-name").value || "").trim();
      var email = (document.getElementById("visitor-email").value || "").trim();
      var phone = (document.getElementById("visitor-phone").value || "").trim();
      var spaceLabel = spaceSelect ? spaceSelect.options[spaceSelect.selectedIndex].text : "General inquiry";
      var vehicleDetailsEl = document.getElementById("vehicle-details");
      var vehicleDetails = vehicleDetailsEl ? (vehicleDetailsEl.value || "").trim() : "";
      var targetDateEl = document.getElementById("move-in-date");
      var targetDate = targetDateEl ? (targetDateEl.value || "").trim() : "";
      var message = (document.getElementById("message").value || "").trim();

      var subject = "Stoker Storage Waitlist / Inquiry (" + spaceLabel + ") - " + name;
      var bodyLines = [
        "Name: " + name,
        "Email: " + email,
        "Phone: " + (phone || "Not provided"),
        "Storage Interest: " + spaceLabel,
        "Vehicle Details: " + (vehicleDetails || "Not provided"),
        "Target Move-In / Season: " + (targetDate || "Flexible"),
        "",
        "Message:",
        message || "Please add me to the waitlist and let me know about next steps."
      ];

      var mailtoHref =
        "mailto:" +
        encodeURIComponent(recipientEmail) +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyLines.join("\n"));

      if (statusBox) {
        statusBox.textContent = "";
        if (isPlaceholder(recipientEmail)) {
          statusBox.className = "notice form-status is-visible";
          var strongWarn = document.createElement("strong");
          strongWarn.textContent = "Email not configured: ";
          statusBox.appendChild(strongWarn);
          statusBox.appendChild(
            document.createTextNode(
              "Update the email field in assets/site-config.js so this form opens a ready-to-send email."
            )
          );
        } else {
          statusBox.className = "notice notice-success form-status is-visible";
          var strongOk = document.createElement("strong");
          strongOk.textContent = "Opening your email app... ";
          statusBox.appendChild(strongOk);
          statusBox.appendChild(
            document.createTextNode(
              "If it does not open automatically, email us directly at "
            )
          );
          var directLink = document.createElement("a");
          directLink.href = "mailto:" + recipientEmail;
          directLink.textContent = recipientEmail;
          statusBox.appendChild(directLink);
          statusBox.appendChild(
            document.createTextNode(" or call/text " + (config.phone || "(260) 267-5391") + ".")
          );
          window.location.href = mailtoHref;
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applySiteConfig();
    initMobileNav();
    initOptionalMedia();
    initContactForm();
  });
})();
