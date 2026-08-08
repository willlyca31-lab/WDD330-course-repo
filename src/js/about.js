import therapists from "../data/therapists.json";


// =========================
// Get Statistics Container
// =========================

const statsContainer = document.querySelector(
    "#about-stats-container"
);


// =========================
// Stop If Not On About Page
// =========================

if (statsContainer) {

    createStatistics();

}


// =========================
// Create Statistics
// =========================

function createStatistics() {

    const therapistCount =
        therapists.length;


    const countries = new Set(
        therapists.map(
            therapist => therapist.location
        )
    );


    const specialties = new Set(
        therapists.map(
            therapist => therapist.specialty
        )
    );


    const languages = new Set(
        therapists.flatMap(
            therapist => therapist.languages
        )
    );


    statsContainer.innerHTML = `

        <article class="stat-card">

            <strong>
                ${therapistCount}+
            </strong>

            <span>
                Therapists
            </span>

        </article>


        <article class="stat-card">

            <strong>
                ${countries.size}
            </strong>

            <span>
                Countries
            </span>

        </article>


        <article class="stat-card">

            <strong>
                ${specialties.size}+
            </strong>

            <span>
                Specialties
            </span>

        </article>


        <article class="stat-card">

            <strong>
                ${languages.size}+
            </strong>

            <span>
                Languages
            </span>

        </article>

    `;
}