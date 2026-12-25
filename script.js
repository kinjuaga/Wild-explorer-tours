
/* =====================================
   WILD EXPLORER TOURS & TRAVEL
   Website JavaScript
===================================== */

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

// Open and close mobile menu

if (menuToggle && navbar) {

  menuToggle.addEventListener("click", function () {

    navbar.classList.toggle("active");

    // Change menu icon
    if (navbar.classList.contains("active")) {
      menuToggle.textContent = "✕";
    } else {
      menuToggle.textContent = "☰";
    }

  });

}


// CLOSE MENU WHEN A LINK IS CLICKED

if (navbar) {

  const navLinks = navbar.querySelectorAll("a");

  navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

      navbar.classList.remove("active");

      if (menuToggle) {
        menuToggle.textContent = "☰";
      }

    });

  });

}


// ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("section[id]");

const navigationLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", function () {

  let currentSection = "";

  sections.forEach(function (section) {

    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {

      currentSection = section.getAttribute("id");

    }

  });


  navigationLinks.forEach(function (link) {

    link.classList.remove("active-link");

    if (link.getAttribute("href") === "#" + currentSection) {

      link.classList.add("active-link");

    }

  });

});


// CURRENT YEAR IN FOOTER

const copyright = document.querySelector(".copyright");

if (copyright) {

  copyright.textContent =
    "© " + new Date().getFullYear() +
    " Wild Explorer Tours & Travel. All rights reserved.";

}


// WHATSAPP CONTACT

const whatsappNumber = "256709635282";

const whatsappMessage =
  "Hello Wild Explorer Tours and Travel. I would like to enquire about your Uganda tour packages.";

const whatsappLink =
  "https://wa.me/" +
  whatsappNumber +
  "?text=" +
  encodeURIComponent(whatsappMessage);

const whatsappButtons = document.querySelectorAll(
  'a[href*="wa.me/"]'
);

whatsappButtons.forEach(function (button) {

  button.setAttribute("href", whatsappLink);

});


// BOOKING ENQUIRY FORM

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const destination = document.getElementById("destination").value;
    const date = document.getElementById("travelDate").value;
    const travellers = document.getElementById("travellers").value;
    const experience = document.getElementById("experience").value;
    const notes = document.getElementById("notes").value.trim();

    const message =
      "NEW TOUR BOOKING ENQUIRY\n\n" +
      "Name: " + name + "\n" +
      "Telephone: " + phone + "\n" +
      "Destination: " + destination + "\n" +
      "Travel Date: " + date + "\n" +
      "Travellers: " + travellers + "\n" +
      "Experience: " + experience + "\n" +
      "Additional Information: " + (notes || "None");

    const whatsappURL =
      "https://wa.me/256709635282?text=" +
      encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
  });
}