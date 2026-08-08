import therapists from "../data/therapists.json";

import { createTherapistCard }
from "../components/Therapistcard.js";


// =========================
// Elements
// =========================

const searchForm = document.querySelector(
    "#therapistSearch"
);

const specialtySelect = document.querySelector(
    "#specialty"
);

const languageSelect = document.querySelector(
    "#language"
);

const locationSelect = document.querySelector(
    "#location"
);

const featuredContainer = document.querySelector(
    "#featured-container"
);


// =========================
// Get Unique Values
// =========================

function getUniqueValues(values) {

    return [...new Set(values)]
        .filter(Boolean)
        .sort();

}


// =========================
// Populate Specialty
// =========================

function populateSpecialties() {

    if (!specialtySelect) {
        return;
    }

    const specialties = getUniqueValues(
        therapists.map(
            (therapist) => therapist.specialty
        )
    );


    specialties.forEach((specialty) => {

        const option =
            document.createElement("option");

        option.value = specialty;

        option.textContent = specialty;

        specialtySelect.appendChild(option);

    });

}


// =========================
// Populate Languages
// =========================

function populateLanguages() {

    if (!languageSelect) {
        return;
    }


    const languages = getUniqueValues(
        therapists.flatMap(
            (therapist) => therapist.languages
        )
    );


    languages.forEach((language) => {

        const option =
            document.createElement("option");

        option.value = language;

        option.textContent = language;

        languageSelect.appendChild(option);

    });

}


// =========================
// Populate Locations
// =========================

function populateLocations() {

    if (!locationSelect) {
        return;
    }


    const locations = getUniqueValues(
        therapists.map(
            (therapist) => therapist.location
        )
    );


    locations.forEach((location) => {

        const option =
            document.createElement("option");

        option.value = location;

        option.textContent = location;

        locationSelect.appendChild(option);

    });

}


// =========================
// Display Featured Therapists
// =========================

function displayFeaturedTherapists() {

    if (!featuredContainer) {
        return;
    }

    const featuredTherapists = therapists.filter(
        (therapist) => therapist.featured === true
    );

    featuredContainer.innerHTML =
        featuredTherapists
            .map(createTherapistCard)
            .join("");
}


// =========================
// Search
// =========================

if (searchForm) {

    searchForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            const search =
                document.querySelector(
                    "#searchInput"
                ).value.trim();


            const specialty =
                specialtySelect.value;


            const language =
                languageSelect.value;


            const location =
                locationSelect.value;


            const params =
                new URLSearchParams();


            if (search) {

                params.set(
                    "search",
                    search
                );

            }


            if (specialty) {

                params.set(
                    "specialty",
                    specialty
                );

            }


            if (language) {

                params.set(
                    "language",
                    language
                );

            }


            if (location) {

                params.set(
                    "location",
                    location
                );

            }


            const queryString =
                params.toString();


            window.location.href =
                queryString
                    ? `directory.html?${queryString}`
                    : "directory.html";

        }
    );

}


// =========================
// Initialize Home Page
// =========================

populateSpecialties();

populateLanguages();

populateLocations();

displayFeaturedTherapists();