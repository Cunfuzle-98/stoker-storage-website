/* ==========================================================================
   Common Site Behavior (Navigation, Business Info Injection, Contact Form)
   You normally do not need to edit this file. Edit assets/site-config.js instead.
   ========================================================================== */

(function () {
  "use strict";

  var config = window.SITE_CONFIG || {};

  var WAITLIST_SPACE_LABELS = {
    "car-truck": "Car/truck",
    "boat": "Boat",
    "boat-rv": "Boat",
    "camper-rv": "Camper/RV/trailer",
    "personal": "Personal items",
    "outdoor": "Outdoor parking"
  };

  function isPlaceholder(value) {
    return typeof value !== "string" || value.trim() === "" || value.indexOf("[") === 0;
  }

  function normalizeSpaceParam(value) {
    if (typeof value !== "string") {
      return "";
    }
    var key = value.trim().toLowerCase();
    return key === "boat-rv" ? "boat" : key;
  }

  function buildWaitlistUrl(baseUrl, spaceKey) {
    if (!baseUrl) {
      return "";
    }
    var normalized = normalizeSpaceParam(spaceKey);
    var label = normalized && WAITLIST_SPACE_LABELS[normalized];
    var entryId = config.waitlistFormSpaceEntryId;
    if (label && entryId && !isPlaceholder(entryId)) {
      var sep = baseUrl.indexOf("?") === -1 ? "?" : "&";
      return (
        baseUrl +
        sep +
        "usp=pp_url&" +
        encodeURIComponent(entryId) +
        "=" +
        encodeURIComponent(label)
      );
    }
    return baseUrl;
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

    document.querySelectorAll("[data-config-href]").forEach(function (link) {
      var key = link.getAttribute("data-config-href");
      if (config[key]) {
        if (key === "waitlistFormUrl") {
          var spaceKey = link.getAttribute("data-waitlist-space");
          link.setAttribute("href", buildWaitlistUrl(config[key], spaceKey));
        } else {
          link.setAttribute("href", config[key]);
        }
      }
    });

    var phoneLinks = document.querySelectorAll("[data-config-tel]");
    phoneLinks.forEach(function (link) {
      if (config.phone) {
        if (!link.querySelector("[data-config]")) {
          link.textContent = config.phone;
        }
        if (!isPlaceholder(config.phone)) {
          var digits = config.phone.replace(/[^+\d]/g, "");
          if (digits) {
            if (digits.length === 10 && digits.charAt(0) !== "+") {
              digits = "+1" + digits;
            }
            link.setAttribute("href", "tel:" + digits);
          }
        }
      }
    });

    var smsLinks = document.querySelectorAll("[data-config-sms]");
    smsLinks.forEach(function (link) {
      if (config.phone && !isPlaceholder(config.phone)) {
        var digits = config.phone.replace(/[^+\d]/g, "");
        if (digits) {
          if (digits.length === 10 && digits.charAt(0) !== "+") {
            digits = "+1" + digits;
          }
          link.setAttribute("href", "sms:" + digits);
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

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        menu.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) {
      return;
    }

    var spaceSelect = document.getElementById("space-type");
    var preselected = "";
    if (window.location.search) {
      var params = new URLSearchParams(window.location.search);
      preselected = normalizeSpaceParam(params.get("space"));
    }

    if (spaceSelect && preselected) {
      for (var i = 0; i < spaceSelect.options.length; i++) {
        if (spaceSelect.options[i].value === preselected) {
          spaceSelect.value = preselected;
          break;
        }
      }
    }

    var primaryWaitlistLink = document.querySelector("[data-waitlist-from-query]");
    if (primaryWaitlistLink && preselected && WAITLIST_SPACE_LABELS[preselected]) {
      var baseWaitlistUrl = config.waitlistFormUrl || primaryWaitlistLink.getAttribute("href");
      if (baseWaitlistUrl) {
        var cleanBase = baseWaitlistUrl.split("?")[0];
        primaryWaitlistLink.setAttribute("href", buildWaitlistUrl(cleanBase, preselected));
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
      var space = spaceSelect ? spaceSelect.options[spaceSelect.selectedIndex].text : "Not sure yet";
      var vehicle = (document.getElementById("vehicle-details").value || "").trim();
      var moveIn = (document.getElementById("move-in-date").value || "").trim();
      var message = (document.getElementById("message").value || "").trim();

      var subject = "Storage Waitlist Inquiry (" + space + ") - " + name;
      var bodyLines = [
        "Name: " + name,
        "Email: " + email,
        "Phone: " + (phone || "Not provided"),
        "Looking to store: " + space,
        "Vehicle: " + (vehicle || "Not provided"),
        "Estimated Start Date: " + (moveIn || "Flexible"),
        "",
        "Message:",
        message || "Please add me to the waitlist and let me know next steps."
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
