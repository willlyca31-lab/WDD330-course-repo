export function createTherapistCard(therapist) {

    return `

        <img
            src="${import.meta.env.BASE_URL}${therapist.image.replace(/^\/+/, "")}"
            alt="${therapist.name}"
            loading="lazy">


        <h3>
            ${therapist.name}
        </h3>


        <p>
            ${therapist.specialty}
        </p>


        <p>
            🌎 ${therapist.languages.join(" • ")}
        </p>


        <p>
            📍 ${therapist.location}
        </p>


        <p>
            💻 ${therapist.session}
        </p>


        <span>
            ⭐ ${therapist.rating}
        </span>


        <a
            href="${import.meta.env.BASE_URL}profile.html?id=${therapist.id}">

            View Profile

        </a>

    `;
}