import{n as e,t}from"./main-5xNAWkrH.js";var n=Object.defineProperty,r=((e,t)=>{let r={};for(var i in e)n(r,i,{get:e[i],enumerable:!0});return t||n(r,Symbol.toStringTag,{value:`Module`}),r})({}),i=document.querySelector(`#profile-container`),a=document.querySelector(`#related-container`),o=document.querySelector(`#related-section`),s=new URLSearchParams(window.location.search).get(`id`);if(!s)i.innerHTML=`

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

    `,o&&(o.style.display=`none`);else{let t=Number(s),n=e.find(e=>e.id===t);n?(l(n),d(n)):(i.innerHTML=`

            <div class="profile-error">

                <h1>
                    Therapist Not Found
                </h1>

                <p>
                    We could not find the therapist you are looking for.
                </p>

                <a
                    href="/WDD330-course-repo/directory.html"
                    class="primary-button">

                    Return to Therapist Directory

                </a>

            </div>

        `,o&&(o.style.display=`none`))}var c=e.find(e=>e.id===therapistId);c?(l(c),d(c)):(i.innerHTML=`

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

    `,o&&(o.style.display=`none`));function l(e){let t=e.plan||`starter`,n=u(t);i.innerHTML=`

        <div class="profile-card ${`profile-${t}`}">


            <!-- ========================= -->
            <!-- Profile Hero -->
            <!-- ========================= -->

            <div class="profile-hero">


                <div class="profile-image-container">

                    <img
                        src="${e.image}"
                        alt="${e.name}"
                        class="profile-image">


                    ${e.featured?`

                        <span class="featured-badge">
                            ⭐ Featured Therapist
                        </span>

                    `:``}


                </div>


                <div class="profile-introduction">


                    <div class="profile-plan">

                        ${n}

                    </div>


                    <h1>
                        ${e.name}
                    </h1>


                    <h2>
                        ${e.specialty}
                    </h2>


                    <div class="profile-rating">

                        ⭐ ${e.rating}

                    </div>


                    <div class="profile-details">


                        <span>
                            📍 ${e.location}
                        </span>


                        <span>
                            💻 ${e.session}
                        </span>


                        <span>
                            🌎 ${e.languages.join(` • `)}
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
                        About ${e.name}
                    </h2>

                    <p>
                        ${e.bio}
                    </p>

                </section>


                <!-- Areas -->

                <section class="profile-section">

                    <h2>
                        Areas of Support
                    </h2>


                    <div class="profile-tags">

                        ${e.areas.map(e=>`
                                <span>
                                    ${e}
                                </span>
                            `).join(``)}

                    </div>

                </section>


                <!-- Experience -->

                <section class="profile-section">

                    <h2>
                        Experience
                    </h2>

                    <div class="profile-highlight">

                        <strong>
                            ${e.experience}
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

                        ${e.credentials.map(e=>`
                                <li>
                                    ✓ ${e}
                                </li>
                            `).join(``)}

                    </ul>

                </section>


                <!-- Languages -->

                <section class="profile-section">

                    <h2>
                        Languages
                    </h2>


                    <div class="profile-tags">

                        ${e.languages.map(e=>`
                                <span>
                                    ${e}
                                </span>
                            `).join(``)}

                    </div>

                </section>


                <!-- Premium Section -->

                ${t===`premium`?`

                    <section class="premium-highlight">

                        <span class="premium-label">
                            ✦ PREMIUM PROFILE
                        </span>

                        <h2>
                            Personalized Support for Your Journey
                        </h2>

                        <p>
                            Connect with ${e.name}
                            through an enhanced LiveMinds
                            professional experience.
                        </p>

                    </section>

                `:``}


                <!-- Contact -->

                <section
                    id="contact"
                    class="profile-contact">

                    <h2>
                        Ready to Take the Next Step?
                    </h2>

                    <p>
                        Connect with ${e.name}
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

    `}function u(e){return e===`premium`?`
            <span class="plan-badge premium">
                👑 Premium
            </span>
        `:e===`professional`?`
            <span class="plan-badge professional">
                ⭐ Professional
            </span>
        `:`
        <span class="plan-badge starter">
            🌱 Starter
        </span>
    `}function d(n){if(!a)return;let r=e.filter(e=>e.id!==n.id&&e.specialty===n.specialty);if(r.length<3){let t=e.filter(e=>e.id!==n.id&&e.location===n.location&&!r.some(t=>t.id===e.id));r=[...r,...t]}if(r.length<3){let t=e.filter(e=>e.id!==n.id&&!r.some(t=>t.id===e.id));r=[...r,...t]}r.slice(0,3).forEach(e=>{a.innerHTML+=`<div class="related-card">

                    ${t(e)}

                </div>`})}export{r as t};