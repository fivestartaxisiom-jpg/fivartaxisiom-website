/* Five Star Taxis IOM LTD — navigation and enquiry form helpers.
   No tracking, no cookies, no third-party requests. */
(function () {
  "use strict";

  /* Mobile navigation ---------------------------------------------------- */
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.getElementById("site-nav");
  var header = document.querySelector("[data-header]");

  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      if (open) {
        nav.setAttribute("data-open", "true");
      } else {
        nav.removeAttribute("data-open");
      }
    };

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        toggle.getAttribute("aria-expanded") === "true" &&
        header &&
        !header.contains(event.target)
      ) {
        setOpen(false);
      }
    });

    if (window.matchMedia) {
      var desktop = window.matchMedia("(min-width: 981px)");
      var onChange = function (event) {
        if (event.matches) {
          setOpen(false);
        }
      };
      if (desktop.addEventListener) {
        desktop.addEventListener("change", onChange);
      } else if (desktop.addListener) {
        desktop.addListener(onChange);
      }
    }
  }

  /* Enquiry form --------------------------------------------------------- */
  var form = document.getElementById("enquiry-form");
  if (form) {
    var typeSelect = form.elements.enquiryType;

    // Allow links such as contact.html?enquiry=corporate to preselect a topic.
    if (typeSelect && window.URLSearchParams) {
      var requested = new URLSearchParams(window.location.search).get("enquiry");
      var allowed = ["general", "airport", "corporate", "wedding", "hospital", "group"];
      if (requested && allowed.indexOf(requested) !== -1) {
        typeSelect.value = requested;
      }
    }
  }

})();
