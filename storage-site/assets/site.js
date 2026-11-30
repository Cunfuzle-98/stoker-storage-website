/* ==========================================================================
   Shared Site Behavior (Navigation, Business Info Injection, Contact Form)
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

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) {
      return;
    }

    var unitSelect = document.getElementById("unit-size");
    if (unitSelect && window.location.search) {
      var params = new URLSearchParams(window.location.search);
      var preselected = params.get("unit");
      if (preselected) {
        for (var i = 0; i < unitSelect.options.length; i++) {
          if (unitSelect.options[i].value === preselected) {
            unitSelect.value = preselected;
            break;
          }
        }
      }
    }

    var recipientEmail = config.email || "[EMAIL]";
    if (!isPlaceholder(recipientEmail)) {
      form.setAttribute("action", "mailto:" + recipientEmail);
    }

    var statusBox = document.getElementById("form-status");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = (document.getElementById("full-name").value || "").trim();
      var email = (document.getElementById("visitor-email").value || "").trim();
      var phone = (document.getElementById("visitor-phone").value || "").trim();
      var unit = unitSelect ? unitSelect.value : "Not sure yet";
      var moveIn = (document.getElementById("move-in-date").value || "").trim();
      var message = (document.getElementById("message").value || "").trim();

      var subject = "Storage Unit Inquiry (" + unit + ") - " + name;
      var bodyLines = [
        "Name: " + name,
        "Email: " + email,
        "Phone: " + (phone || "Not provided"),
        "Preferred Unit Size: " + unit,
        "Estimated Move-In Date: " + (moveIn || "Flexible"),
        "",
        "Message:",
        message || "Please let me know about availability and next steps."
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
          strongWarn.textContent = "Placeholder email detected: ";
          statusBox.appendChild(strongWarn);
          statusBox.appendChild(
            document.createTextNode(
              "Update the email field in assets/site-config.js with your real email address so this form opens a ready-to-send email to your inbox."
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
            document.createTextNode(" or call " + (config.phone || "[PHONE]") + ".")
          );
          window.location.href = mailtoHref;
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applySiteConfig();
    initMobileNav();
    initContactForm();
  });
})();
