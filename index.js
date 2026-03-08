const RESPONSIVE_WIDTH = 1024;

gsap.registerPlugin(ScrollTrigger);

/* ---------------- HEADER VARIABLES ---------------- */

let headerWhiteBg = false;
let isHeaderCollapsed = window.innerWidth < RESPONSIVE_WIDTH;

const collapseHeaderItems = document.getElementById("collapsed-items");
const collapseBtn = document.getElementById("collapse-btn");
const expandingBg = document.getElementById("expanding-header-bg");

/* ---------------- HERO HEADER ANIMATION ---------------- */

if (expandingBg) {
  gsap.to(expandingBg, {
    height: "100%",
    duration: 3,
    scrollTrigger: {
      trigger: "#hero-section",
      start: "50px 10px",
      end: "80px 50px",
      scrub: 1
    }
  });
}

ScrollTrigger.create({
  trigger: "#hero-section",
  start: "50px 10px",
  end: "60px 40px",
  scrub: 1,

  onEnter: () => {
    document.querySelectorAll(".header-links").forEach(el => {
      el.classList.toggle("header-white-bg");
    });

    if (collapseBtn && isHeaderCollapsed) {
      collapseBtn.classList.add("primary-text-color");
    }

    headerWhiteBg = true;
  },

  onEnterBack: () => {
    document.querySelectorAll(".header-links").forEach(el => {
      el.classList.toggle("header-white-bg");
    });

    if (collapseBtn) {
      collapseBtn.classList.remove("primary-text-color");
    }

    headerWhiteBg = false;
  }
});

/* ---------------- MENU IMAGE HOVER EFFECT ---------------- */

document.querySelectorAll(".menu-item-container").forEach(item => {

  const img = item.querySelector("img");

  if (!img) return;

  item.addEventListener("mouseenter", () => {
    img.style.transform = "scale(1.1)";
  });

  item.addEventListener("mouseleave", () => {
    img.style.transform = "scale(1)";
  });

});

/* ---------------- REVIEW SLIDESHOW ---------------- */

const reviewContainer = document.querySelector(".review-container");

if (reviewContainer && typeof SlideShow !== "undefined") {
  new SlideShow(reviewContainer, true, 10000);
}

/* ---------------- MOBILE HEADER TOGGLE ---------------- */

function onHeaderClickOutside(e) {

  if (!collapseHeaderItems) return;

  if (!collapseHeaderItems.contains(e.target) && e.target !== collapseBtn) {
    toggleHeader();
  }
}

function toggleHeader() {

  if (!collapseHeaderItems || !collapseBtn) return;

  if (isHeaderCollapsed) {

    collapseHeaderItems.classList.add("!tw-opacity-100");
    collapseHeaderItems.style.width = "60vw";

    collapseBtn.classList.remove("bi-list", "primary-text-color");
    collapseBtn.classList.add("bi-x");

    isHeaderCollapsed = false;

    setTimeout(() => {
      window.addEventListener("click", onHeaderClickOutside);
    }, 10);

  } else {

    collapseHeaderItems.classList.remove("!tw-opacity-100");
    collapseHeaderItems.style.width = "0vw";

    collapseBtn.classList.remove("bi-x");
    collapseBtn.classList.add("bi-list");

    if (headerWhiteBg) {
      collapseBtn.classList.add("primary-text-color");
    }

    isHeaderCollapsed = true;

    window.removeEventListener("click", onHeaderClickOutside);
  }
}

/* ---------------- RESPONSIVE FIX ---------------- */

function responsive() {

  if (!collapseHeaderItems || !collapseBtn) return;

  if (window.innerWidth > RESPONSIVE_WIDTH) {

    collapseHeaderItems.style.width = "";
    isHeaderCollapsed = false;

  } else {

    isHeaderCollapsed = true;

    collapseBtn.classList.add("bi-list");

    if (headerWhiteBg) {
      collapseBtn.classList.add("primary-text-color");
    }
  }
}

window.addEventListener("resize", responsive);

/* ---------------- BOOKING DATE LIMIT ---------------- */

const bookingDate = document.querySelector("#date");

if (bookingDate) {

  const today = new Date().toISOString().split("T")[0];
  bookingDate.setAttribute("min", today);

}

/* ---------------- TIME DROPDOWN ---------------- */

const timings = document.querySelector("#timings");

if (timings) {

  for (let hour = 7; hour <= 21; hour++) {

    const time = `${hour}:00`;

    const option = document.createElement("option");
    option.value = time;
    option.textContent = time;

    timings.appendChild(option);
  }
}

/* ---------------- RESERVATION FORM ---------------- */

const reservationForm = document.querySelector("#reservation-form");

if (reservationForm) {

  reservationForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const formData = new FormData(reservationForm);

    const data = Object.fromEntries(formData.entries());

    try {

      const response = await fetch("/api/reservation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      alert(result.message || "Reservation submitted!");

      reservationForm.reset();

    } catch (error) {

      console.error(error);
      alert("Server error. Please try again.");

    }

  });

}

/* ---------------- REVIEW MODAL ---------------- */

const reviewModalElement = document.querySelector("#modal");
let reviewModal = null;

if (reviewModalElement && typeof Modal !== "undefined") {
  reviewModal = new Modal(reviewModalElement);
}

/* ---------------- STAR RATING ---------------- */

const starContainer = document.querySelector(".stars");
const stars = document.querySelectorAll(".star");

function handleStarHover(event) {

  const rating = parseInt(event.currentTarget.dataset.value);

  stars.forEach(star => {

    const value = parseInt(star.dataset.value);

    if (value <= rating) {
      star.classList.add("active");
    } else {
      star.classList.remove("active");
    }

  });

}

function handleStarClicked(event) {

  if (!reviewModal) return;

  const rating = parseInt(event.currentTarget.dataset.value);

  if (rating < 4) {

    reviewModal.updateModal(
      "We are sorry you are disappointed",
      "Please tell us what we can improve."
    );

    reviewModal.showModalInput();
    reviewModal.updateButton("Submit");

  } else {

    reviewModal.updateModal(
      "Thank you!",
      "We are glad you enjoyed our food. Please rate us on Google Maps!"
    );

    reviewModal.hideModalInput();
    reviewModal.updateButton(
      "Open Maps",
      "https://www.google.com/maps"
    );

  }

  reviewModal.show();

}

function clearStars() {
  stars.forEach(star => star.classList.remove("active"));
}

stars.forEach(star => {

  star.addEventListener("mouseover", handleStarHover);
  star.addEventListener("click", handleStarClicked);

});

if (starContainer) {
  starContainer.addEventListener("mouseleave", clearStars);
}