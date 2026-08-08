

import { createTherapistCard } from "../components/therapistCard.js";

const featuredContainer = document.querySelector("#featured-container");

async function loadFeaturedTherapists() {
    try {
        const response = await fetch(
            `${import.meta.env.BASE_URL}data/therapist.json`
        );

        if (!response.ok) {
            throw new Error("Failed to load therapist data.");
        }

        const therapists = await response.json();

        const featuredTherapists = therapists.filter(
            therapist => therapist.featured
        );

        featuredContainer.innerHTML = featuredTherapists
            .map(createTherapistCard)
            .join("");

    } catch (error) {
        console.error("Error loading therapists:", error);

        featuredContainer.innerHTML = `
            <p>Unable to load therapists at this time.</p>
        `;
    }
}

loadFeaturedTherapists();

