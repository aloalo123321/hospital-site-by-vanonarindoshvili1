"use strict";

/**
 * Add event listener on multiple elements
 */
const addEventOnElements = function (elements, eventType, callback) {
  if (!elements) return;
  for (let i = 0; i < elements.length; i++) {
    elements[i].addEventListener(eventType, callback);
  }
};

/**
 * PRELOADER
 * Preloader will be visible until document load
 */
const preloader = document.querySelector("[data-preloader]");
window.addEventListener("load", function () {
  if (preloader) preloader.classList.add("loaded");
  document.body.classList.add("loaded");
});

/**
 * MOBILE NAVBAR
 * Show the mobile navbar when clicking menu button
 * Hide after clicking close button or overlay
 */
const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const overlay = document.querySelector("[data-overlay]");

const toggleNav = function () {
  if (!navbar || !overlay) return;
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("nav-active");
};

addEventOnElements(navTogglers, "click", toggleNav);

/**
 * HEADER & BACK TO TOP BUTTON
 * Active header & back top btn when window scroll down to 100px
 */
const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

const activeElementOnScroll = function () {
  if (window.scrollY > 100) {
    header?.classList.add("active");
    backTopBtn?.classList.add("active");
  } else {
    header?.classList.remove("active");
    backTopBtn?.classList.remove("active");
  }
};

window.addEventListener("scroll", activeElementOnScroll);

/**
 * TABS FUNCTIONALITY
 */
const tabs = document.querySelectorAll(".tab-btn");
const tabContent = document.getElementById("tab-content");

const content = {
  vision: `ჩვენი ხედვაა ვიყოთ წამყვანი სამედიცინო დაწესებულება, რომელიც გამოირჩევა ინოვაციებით, სანდოობით და ადამიანზე ორიენტირებული მიდგომით.`,
  mission: `ჩვენი მისიაა თითოეული პაციენტის კეთილდღეობა — უზრუნველვყოთ მათთვის ხელმისაწვდომი, უსაფრთხო და ხარისხიანი სამედიცინო მომსახურება.`,
  strategy: `ჩვენი სტრატეგია ეფუძნება უწყვეტ განვითარებას, პროფესიული განათლების ზრდას და თანამედროვე ტექნოლოგიების დანერგვას სამედიცინო პრაქტიკაში.`,
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const selected = tab.getAttribute("data-tab");
    tabContent.textContent = content[selected];
  });
});

/**
 * SCROLL REVEAL
 * Reveal elements on scroll
 */
const revealElements = document.querySelectorAll("[data-reveal]");

const revealElementOnScroll = function () {
  for (let i = 0; i < revealElements.length; i++) {
    if (
      revealElements[i].getBoundingClientRect().top <
      window.innerHeight / 1.15
    ) {
      revealElements[i].classList.add("revealed");
    } else {
      revealElements[i].classList.remove("revealed");
    }
  }
};

window.addEventListener("scroll", revealElementOnScroll);
window.addEventListener("load", revealElementOnScroll);

const doctors = [
  {
    name: "Dr. John Doe",
    specialty: "Cardiologist",
    experience: "10 years",
    image: "./assets/images/doctor1.jpg",
  },
  {
    name: "Dr. Jane Smith",
    specialty: "Neurologist",
    experience: "8 years",
    image: "./assets/images/doctor2.jpg",
  },
  {
    name: "Dr. Michael Brown",
    specialty: "Pediatrician",
    experience: "12 years",
    image: "./assets/images/doctor3.jpg",
  },
  {
    name: "Dr. Emily Davis",
    specialty: "Dermatologist",
    experience: "9 years",
    image: "./assets/images/doctor4.jpg",
  },
  {
    name: "Dr. Robert Wilson",
    specialty: "Orthopedic",
    experience: "15 years",
    image: "./assets/images/doctor5.jpg",
  },
  {
    name: "Dr. Linda Taylor",
    specialty: "Gynecologist",
    experience: "7 years",
    image: "./assets/images/doctor6.jpg",
  },
];

const container = document.getElementById("doctors-container");

doctors.forEach((doctor, index) => {
  const card = document.createElement("div");
  card.classList.add("doctor-card");

  card.innerHTML = `
    <img src="${doctor.image}" alt="${doctor.name}">
    <h3>${doctor.name}</h3>
    <p>${doctor.specialty}</p>
    <p>Experience: ${doctor.experience}</p>
  `;

  container.appendChild(card);

  // ანიმაცია – ცოტაოდენი დაგვიანებით თითოეულ ბარათზე
  setTimeout(() => {
    card.style.opacity = "1";
    card.style.transform = "translateY(0)";
  }, index * 150); // 150ms delay თითოეული ბარათისთვის
});
