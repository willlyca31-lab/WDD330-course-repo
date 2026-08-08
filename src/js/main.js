import "../css/style.css";
import "../css/responsive.css";
import "../css/darkmode.css";
import "../css/about.css";

import therapists from "../data/therapists.json";

import { createHeader } from "../components/header.js";
import { createFooter } from "../components/footer.js";

import { initializeSearch } from "./search.js";


// =========================
// Load Header
// =========================

const header = document.querySelector("#header");

if (header) {
    header.innerHTML = createHeader();
}


// =========================
// Load Footer
// =========================

const footer = document.querySelector("#footer");

if (footer) {
    footer.innerHTML = createFooter();
}


// =========================
// Dark Mode
// =========================

const themeToggle =
    document.querySelector("#themeToggle");

const savedTheme =
    localStorage.getItem("darkMode");

if (savedTheme === "enabled") {
    document.body.classList.add("dark");
}

if (themeToggle) {

    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }

    themeToggle.addEventListener(
        "click",
        () => {

            document.body.classList.toggle("dark");

            const darkMode =
                document.body.classList.contains("dark");

            localStorage.setItem(
                "darkMode",
                darkMode
                    ? "enabled"
                    : "disabled"
            );

            themeToggle.textContent =
                darkMode
                    ? "☀️"
                    : "🌙";
        }
    );
}


// =========================
// Initialize Search
// =========================

initializeSearch(therapists);


// =========================
// Therapist Profile Page
// =========================

if (document.querySelector("#profile-container")) {
    import("./profile.js");
}


// =========================
// About Page
// =========================

if (document.querySelector("#about-stats-container")) {
    import("./about.js");
}