import{n as e}from"./main-5xNAWkrH.js";var t=document.querySelector(`#about-stats-container`);t&&n();function n(){let n=e.length,r=new Set(e.map(e=>e.location)),i=new Set(e.map(e=>e.specialty)),a=new Set(e.flatMap(e=>e.languages));t.innerHTML=`

        <article class="stat-card">

            <strong>
                ${n}+
            </strong>

            <span>
                Therapists
            </span>

        </article>


        <article class="stat-card">

            <strong>
                ${r.size}
            </strong>

            <span>
                Countries
            </span>

        </article>


        <article class="stat-card">

            <strong>
                ${i.size}+
            </strong>

            <span>
                Specialties
            </span>

        </article>


        <article class="stat-card">

            <strong>
                ${a.size}+
            </strong>

            <span>
                Languages
            </span>

        </article>

    `}