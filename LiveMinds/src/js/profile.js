import therapists from "../data/therapists.json";

import {
    createTherapistCard
} from "../components/TherapistCard.js";


// =========================
// Get Page Elements
// =========================

const profileContainer = document.querySelector(
    "#profile-container"
);

const relatedContainer = document.querySelector(
    "#related-container"
);

const relatedSection = document.querySelector(
    "#related-section"
);


// =========================
// Get Therapist ID
// =========================

const params = new URLSearchParams(
    window.location.search
);

const idParam = params.get("id");


// =========================
// Handle Missing ID
// =========================

if (!idParam) {

    profileContainer.innerHTML = `

        <div class="profile-error">

            <h1>
                Choose a Therapist
            </h1>

            <p>
                Please select a therapist from our directory
                to view their professional profile.
            </p>

            <a
                href="directory.html"
                class="primary-button">

                Browse Therapists

            </a>

        </div>

    `;

    if (relatedSection) {
        relatedSection.style.display = "none";
    }


// =========================
// Find Therapist
// =========================

} else {

    const therapistId = Number(idParam);

    const therapist = therapists.find(
        (item) => item.id === therapistId
    );


    // =========================
    // Invalid Therapist ID
    // =========================

    if (!therapist) {

        profileContainer.innerHTML = `

            <div class="profile-error">

                <h1>
                    Therapist Not Found
                </h1>

                <p>
                    We could not find the therapist you are looking for.
                </p>

                <a
                    href="${import.meta.env.BASE_URL}directory.html"
                    class="primary-button">

                    Return to Therapist Directory

                </a>

            </div>

        `;

        if (relatedSection) {
            relatedSection.style.display = "none";
        }


    // =========================
    // Valid Therapist
    // =========================

    } else {

        createProfile(therapist);

        createRelatedTherapists(therapist);

    }

}

// =========================
// Find Therapist
// =========================

const therapist = therapists.find(
    (item) => item.id === therapistId
);


// =========================
// Display Therapist
// =========================

if (!therapist) {

    profileContainer.innerHTML = `

        <div class="profile-error">

            <h1>
                Therapist Not Found
            </h1>

            <p>
                We could not find the therapist you are looking for.
            </p>

            <a
                href="directory.html"
                class="primary-button">

                Return to Therapist Directory

            </a>

        </div>

    `;

    if (relatedSection) {
        relatedSection.style.display = "none";
    }

} else {

    createProfile(therapist);

    createRelatedTherapists(therapist);

}


// =========================
// Create Therapist Profile
// =========================

function createProfile(therapist) {

    const plan = therapist.plan || "starter";

    const planLabel = getPlanLabel(plan);

    const planClass = `profile-${plan}`;

    profileContainer.innerHTML = `

        <div class="profile-card ${planClass}">


            <!-- ========================= -->
            <!-- Profile Hero -->
            <!-- ========================= -->

            <div class="profile-hero">


                <div class="profile-image-container">

                    <img
                        src="${therapist.image}"
                        alt="${therapist.name}"
                        class="profile-image">


                    ${therapist.featured ? `

                        <span class="featured-badge">
                            ⭐ Featured Therapist
                        </span>

                    ` : ""}


                </div>


                <div class="profile-introduction">


                    <div class="profile-plan">

                        ${planLabel}

                    </div>


                    <h1>
                        ${therapist.name}
                    </h1>


                    <h2>
                        ${therapist.specialty}
                    </h2>


                    <div class="profile-rating">

                        ⭐ ${therapist.rating}

                    </div>


                    <div class="profile-details">


                        <span>
                            📍 ${therapist.location}
                        </span>


                        <span>
                            💻 ${therapist.session}
                        </span>


                        <span>
                            🌎 ${therapist.languages.join(" • ")}
                        </span>


                    </div>


                    <a
                        href="#contact"
                        class="profile-primary-button">

                        Connect With Me

                    </a>


                </div>

            </div>


            <!-- ========================= -->
            <!-- Profile Information -->
            <!-- ========================= -->

            <div class="profile-content">


                <!-- About -->

                <section class="profile-section">

                    <h2>
                        About ${therapist.name}
                    </h2>

                    <p>
                        ${therapist.bio}
                    </p>

                </section>


                <!-- Areas -->

                <section class="profile-section">

                    <h2>
                        Areas of Support
                    </h2>


                    <div class="profile-tags">

                        ${therapist.areas
                            .map(area => `
                                <span>
                                    ${area}
                                </span>
                            `)
                            .join("")}

                    </div>

                </section>


                <!-- Experience -->

                <section class="profile-section">

                    <h2>
                        Experience
                    </h2>

                    <div class="profile-highlight">

                        <strong>
                            ${therapist.experience}
                        </strong>

                        <span>
                            Professional Experience
                        </span>

                    </div>

                </section>


                <!-- Credentials -->

                <section class="profile-section">

                    <h2>
                        Credentials & Training
                    </h2>


                    <ul class="credentials-list">

                        ${therapist.credentials
                            .map(credential => `
                                <li>
                                    ✓ ${credential}
                                </li>
                            `)
                            .join("")}

                    </ul>

                </section>


                <!-- Languages -->

                <section class="profile-section">

                    <h2>
                        Languages
                    </h2>


                    <div class="profile-tags">

                        ${therapist.languages
                            .map(language => `
                                <span>
                                    ${language}
                                </span>
                            `)
                            .join("")}

                    </div>

                </section>


                <!-- Premium Section -->

                ${plan === "premium" ? `

                    <section class="premium-highlight">

                        <span class="premium-label">
                            ✦ PREMIUM PROFILE
                        </span>

                        <h2>
                            Personalized Support for Your Journey
                        </h2>

                        <p>
                            Connect with ${therapist.name}
                            through an enhanced LiveMinds
                            professional experience.
                        </p>

                    </section>

                ` : ""}


                <!-- Contact -->

                <section
                    id="contact"
                    class="profile-contact">

                    <h2>
                        Ready to Take the Next Step?
                    </h2>

                    <p>
                        Connect with ${therapist.name}
                        and explore whether this therapist
                        is right for you.
                    </p>


                    <a
                        href="mailto:contact@liveminds.com"
                        class="profile-primary-button">

                        Request a Consultation

                    </a>

                </section>


            </div>

        </div>

    `;
}


// =========================
// Plan Label
// =========================

function getPlanLabel(plan) {

    if (plan === "premium") {

        return `
            <span class="plan-badge premium">
                👑 Premium
            </span>
        `;

    }

    if (plan === "professional") {

        return `
            <span class="plan-badge professional">
                ⭐ Professional
            </span>
        `;

    }

    return `
        <span class="plan-badge starter">
            🌱 Starter
        </span>
    `;
}


// =========================
// Related Therapists
// =========================

function createRelatedTherapists(currentTherapist) {

    if (!relatedContainer) {
        return;
    }


    // First find therapists
    // with the same specialty.

    let related = therapists.filter(
        therapist =>
            therapist.id !== currentTherapist.id &&
            therapist.specialty === currentTherapist.specialty
    );


    // If there are not enough therapists
    // with the same specialty,
    // add therapists from the same location.

    if (related.length < 3) {

        const sameLocation = therapists.filter(
            therapist =>
                therapist.id !== currentTherapist.id &&
                therapist.location === currentTherapist.location &&
                !related.some(
                    item => item.id === therapist.id
                )
        );

        related = [
            ...related,
            ...sameLocation
        ];
    }


    // If we still need more therapists,
    // add other therapists.

    if (related.length < 3) {

        const others = therapists.filter(
            therapist =>
                therapist.id !== currentTherapist.id &&
                !related.some(
                    item => item.id === therapist.id
                )
        );

        related = [
            ...related,
            ...others
        ];
    }


    // Display only three.

    related
        .slice(0, 3)
        .forEach(therapist => {

            relatedContainer.innerHTML +=
                `<div class="related-card">

                    ${createTherapistCard(therapist)}

                </div>`;

        });
}