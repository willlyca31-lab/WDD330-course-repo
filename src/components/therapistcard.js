
export function createTherapistCard(therapist) {
    return `
        <article class="therapist-card">

            <img
                src="${import.meta.env.BASE_URL}${therapist.image.replace(/^\/+/, "")}"
                alt="${therapist.name}"
                loading="lazy">

            <h3>${therapist.name}</h3>

            <p class="therapist-specialty">
                ${therapist.specialty}
            </p>

            <p class="therapist-languages">
                🌎 ${therapist.languages.join(" • ")}
            </p>

            <p class="therapist-location">
                📍 ${therapist.location}
            </p>

            <p class="therapist-session">
                💻 ${therapist.session}
            </p>

            <p class="therapist-rating">
                ⭐ ${therapist.rating}
            </p>

            <a href="${import.meta.env.BASE_URL}profile.html?id=${therapist.id}">
                View Profile
            </a>

        </article>
    `;
}
