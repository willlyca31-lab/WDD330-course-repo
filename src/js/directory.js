import "../css/style.css";
import "../css/responsive.css";
import "../css/darkmode.css";

import therapists from "../data/therapists.json";

import { createTherapistCard }
from "../components/therapistcard.js";


// =========================
// Elements
// =========================

const container =
    document.querySelector("#therapist-container");

const searchForm =
    document.querySelector("#therapistSearch");

const searchInput =
    document.querySelector("#searchInput");

const specialtySelect =
    document.querySelector("#specialty");

const languageSelect =
    document.querySelector("#language");

const locationSelect =
    document.querySelector("#location");


// =========================
// Get Unique Values
// =========================

function getUniqueValues(values) {

    return [...new Set(values)]
        .filter(Boolean)
        .sort();

}


// =========================
// Populate Select
// =========================

function populateSelect(select, values) {

    if (!select) {
        return;
    }

    const uniqueValues =
        getUniqueValues(values);

    uniqueValues.forEach((value) => {

        const option =
            document.createElement("option");

        option.value = value;

        option.textContent = value;

        select.appendChild(option);

    });

}


// =========================
// Populate Filters
// =========================

function populateFilters() {

    populateSelect(
        specialtySelect,
        therapists.map(
            (therapist) =>
                therapist.specialty
        )
    );


    populateSelect(
        languageSelect,
        therapists.flatMap(
            (therapist) =>
                therapist.languages
        )
    );


    populateSelect(
        locationSelect,
        therapists.map(
            (therapist) =>
                therapist.location
        )
    );

}


// =========================
// Display Therapists
// =========================

function displayTherapists(list) {

    if (!container) {
        return;
    }

    container.innerHTML = "";


    if (list.length === 0) {

        container.innerHTML = `
            <p class="no-results">
                No therapists found matching
                your search.
            </p>
        `;

        return;
    }


    list.forEach((therapist) => {

        container.insertAdjacentHTML(
            "beforeend",
            createTherapistCard(therapist)
        );

    });

}


// =========================
// Filter Therapists
// =========================

function filterTherapists() {

    const search =
        searchInput?.value
            .trim()
            .toLowerCase() || "";


    const specialty =
        specialtySelect?.value || "";


    const language =
        languageSelect?.value || "";


    const location =
        locationSelect?.value || "";


    return therapists.filter(
        (therapist) => {


            // =========================
            // Search
            // =========================

            const matchesSearch =
                !search ||

                therapist.name
                    .toLowerCase()
                    .includes(search) ||

                therapist.specialty
                    .toLowerCase()
                    .includes(search) ||

                therapist.location
                    .toLowerCase()
                    .includes(search) ||

                therapist.languages.some(
                    (item) =>
                        item
                            .toLowerCase()
                            .includes(search)
                );


            // =========================
            // Specialty
            // =========================

            const matchesSpecialty =
                !specialty ||
                therapist.specialty === specialty;


            // =========================
            // Language
            // =========================

            const matchesLanguage =
                !language ||
                therapist.languages.includes(
                    language
                );


            // =========================
            // Location
            // =========================

            const matchesLocation =
                !location ||
                therapist.location === location;


            return (
                matchesSearch &&
                matchesSpecialty &&
                matchesLanguage &&
                matchesLocation
            );

        }
    );

}


// =========================
// Read URL Parameters
// =========================

function loadSearchParameters() {

    const params =
        new URLSearchParams(
            window.location.search
        );


    const search =
        params.get("search");

    const specialty =
        params.get("specialty");

    const language =
        params.get("language");

    const location =
        params.get("location");


    if (searchInput && search) {

        searchInput.value = search;

    }


    if (specialtySelect && specialty) {

        specialtySelect.value =
            specialty;

    }


    if (languageSelect && language) {

        languageSelect.value =
            language;

    }


    if (locationSelect && location) {

        locationSelect.value =
            location;

    }

}


// =========================
// Search Form
// =========================

if (searchForm) {

    searchForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();

            const results =
                filterTherapists();

            displayTherapists(results);

        }
    );

}


// =========================
// Initialize Directory
// =========================

populateFilters();

loadSearchParameters();

displayTherapists(
    filterTherapists()
);