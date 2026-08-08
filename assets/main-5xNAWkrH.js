(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{id:1,name:`Dr. Maria Lopez`,specialty:`Anxiety Therapy`,languages:[`Spanish`,`English`],location:`Mexico`,session:`Online`,rating:4.8,image:`images/therapists/therapist5.jpg`,plan:`premium`,featured:!0,bio:`Dr. Maria Lopez helps clients manage anxiety, stress, and emotional challenges through a supportive and personalized approach.`,experience:`8 years`,credentials:[`Clinical Psychology`,`Cognitive Behavioral Therapy`],areas:[`Anxiety`,`Stress`,`Self-Esteem`,`Life Transitions`]},{id:2,name:`Dr. Sarah Johnson`,specialty:`Clinical Psychology`,languages:[`French`,`English`],location:`United States`,session:`Online`,rating:4.9,image:`images/therapists/therapist2.jpg`,plan:`professional`,featured:!0,bio:`Dr. Sarah Johnson provides compassionate psychological support for individuals working through emotional and personal challenges.`,experience:`10 years`,credentials:[`Clinical Psychology`,`Individual Counseling`],areas:[`Emotional Wellness`,`Anxiety`,`Personal Growth`,`Stress Management`]},{id:3,name:`Dr. Michael Smith`,specialty:`Family Therapy`,languages:[`French`,`English`],location:`Canada`,session:`Online`,rating:4.7,image:`images/therapists/therapist3.jpg`,plan:`starter`,featured:!1,bio:`Dr. Michael Smith works with individuals and families to improve communication, strengthen relationships, and navigate difficult transitions.`,experience:`6 years`,credentials:[`Family Therapy`,`Relationship Counseling`],areas:[`Family Relationships`,`Communication`,`Parenting`,`Life Transitions`]},{id:4,name:`Dr. Ana Martinez`,specialty:`Relationship Therapy`,languages:[`Spanish`,`English`],location:`Mexico`,session:`Online`,rating:4.8,image:`images/therapists/therapist4.jpg`,plan:`professional`,featured:!0,bio:`Dr. Ana Martinez helps individuals and couples build healthier relationships through communication, emotional awareness, and mutual understanding.`,experience:`7 years`,credentials:[`Relationship Therapy`,`Couples Counseling`],areas:[`Relationships`,`Communication`,`Couples Counseling`,`Emotional Connection`]},{id:5,name:`Dr. James Wilson`,specialty:`Depression Therapy`,languages:[`English`],location:`United States`,session:`Online`,rating:4.6,image:`images/therapists/therapist1.jpg`,plan:`starter`,featured:!1,bio:`Dr. James Wilson supports clients experiencing low mood, emotional difficulties, and challenges that affect everyday life.`,experience:`5 years`,credentials:[`Psychological Counseling`,`Depression Support`],areas:[`Depression`,`Emotional Wellness`,`Stress`,`Self-Care`]},{id:6,name:`Dr. Laura Hernandez`,specialty:`Child Psychology`,languages:[`Spanish`,`English`],location:`Mexico`,session:`Online`,rating:4.9,image:`images/therapists/therapist6.jpg`,plan:`premium`,featured:!0,bio:`Dr. Laura Hernandez specializes in helping children and families navigate emotional, behavioral, and developmental challenges in a supportive environment.`,experience:`12 years`,credentials:[`Child Psychology`,`Family Counseling`,`Child Development`],areas:[`Child Development`,`Behavioral Support`,`Family Relationships`,`Emotional Development`]},{id:7,name:`Dr. Robert Anderson`,specialty:`Stress Management`,languages:[`English`,`French`],location:`Canada`,session:`Online`,rating:4.7,image:`images/therapists/therapist7.jpg`,plan:`professional`,featured:!0,bio:`Dr. Robert Anderson helps clients develop practical strategies for managing stress, maintaining balance, and improving emotional well-being.`,experience:`9 years`,credentials:[`Stress Management`,`Mindfulness-Based Counseling`],areas:[`Stress`,`Burnout`,`Mindfulness`,`Work-Life Balance`]},{id:8,name:`Dr. Claire Dubois`,specialty:`Clinical Psychology`,languages:[`French`,`English`],location:`France`,session:`Online`,rating:4.8,image:`images/therapists/therapist8.jpg`,plan:`starter`,featured:!1,bio:`Dr. Claire Dubois provides a welcoming space for individuals seeking support with emotional health, personal growth, and everyday challenges.`,experience:`6 years`,credentials:[`Clinical Psychology`,`Individual Counseling`],areas:[`Personal Growth`,`Emotional Wellness`,`Stress`,`Self-Esteem`]},{id:9,name:`Dr. Daniel Brown`,specialty:`Anxiety Therapy`,languages:[`English`],location:`United Kingdom`,session:`Online`,rating:4.6,image:`images/therapists/therapist9.jpg`,plan:`starter`,featured:!1,bio:`Dr. Daniel Brown helps clients understand and manage anxiety while developing practical tools for greater confidence and emotional balance.`,experience:`5 years`,credentials:[`Anxiety Counseling`,`Cognitive Behavioral Therapy`],areas:[`Anxiety`,`Stress`,`Confidence`,`Emotional Wellness`]},{id:10,name:`Dr. Sophie Martin`,specialty:`Relationship Therapy`,languages:[`French`,`English`],location:`France`,session:`Online`,rating:4.9,image:`images/therapists/therapist10.jpg`,plan:`professional`,featured:!0,bio:`Dr. Sophie Martin works with individuals and couples who want to improve communication, strengthen emotional connections, and create healthier relationships.`,experience:`11 years`,credentials:[`Relationship Therapy`,`Couples Counseling`],areas:[`Relationships`,`Couples Counseling`,`Communication`,`Emotional Connection`]}];function t(){let e=`/WDD330-course-repo/`;return`

        <nav class="navbar">


            <!-- Logo -->

            <a
                href="${e}"
                class="logo">


                <img
                    src="${e}images/logo/logo.jpg"
                    alt="LiveMinds Logo">


                <span>

                    Live<span class="highlight">Minds</span>

                </span>


            </a>


            <!-- Mobile Menu Button -->

            <button

                class="menu-button"

                aria-label="Open Menu">

                ☰

            </button>


            <!-- Navigation -->

            <ul class="nav-links">


                <li>

                    <a href="${e}">

                        Home

                    </a>

                </li>


                <li>

                    <a href="${e}directory.html">

                        Directory

                    </a>

                </li>


                <li>

                    <a href="${e}profile.html">

                        Profile

                    </a>

                </li>


                <li>

                    <a href="${e}about.html">

                        About Us

                    </a>

                </li>


            </ul>


            <!-- Dark Mode -->

            <button

                id="themeToggle"

                class="theme-button"

                aria-label="Toggle Dark Mode">

                🌙

            </button>


        </nav>

    `}function n(){return`

        <div class="footer-content">


            <!-- ========================= -->
            <!-- Brand -->
            <!-- ========================= -->

            <div class="footer-brand">

                <div class="footer-logo">

                    <span class="footer-logo-mark">
                        ✦
                    </span>

                    <h3>
                        LiveMinds
                    </h3>

                </div>


                <p>

                    Connecting people with trusted mental health
                    professionals.

                </p>


                <span class="footer-motto">

                    Your mind matters. Your journey matters.

                </span>

            </div>



            <!-- ========================= -->
            <!-- Quick Links -->
            <!-- ========================= -->

            <div class="footer-links">

                <h4>
                    Explore
                </h4>


                <a href="index.html">
                    Home
                </a>


                <a href="directory.html">
                    Find a Therapist
                </a>


                <a href="about.html">
                    About
                </a>


                <a href="#">
                    Contact
                </a>

            </div>



            <!-- ========================= -->
            <!-- Project -->
            <!-- ========================= -->

            <div class="footer-project">

                <h4>
                    LiveMinds Project
                </h4>


                <p>
                    WDD330 Final Project
                </p>


                <p>
                    Created by
                    <strong>
                        Wilson Cardichon
                    </strong>
                </p>


                <a
                    class="footer-linkedin"
                    href="https://www.linkedin.com/in/wilsonn-cardichon-893078134/"
                    target="_blank"
                    rel="noopener noreferrer">

                    <span>
                        in
                    </span>

                    LinkedIn

                </a>

            </div>


        </div>



        <!-- ========================= -->
        <!-- Bottom -->
        <!-- ========================= -->

        <div class="footer-bottom">

            <span>
                © 2026 LiveMinds
            </span>


            <span>
                Built with purpose &nbsp;•&nbsp; Built with empathy
            </span>

        </div>

    `}function r(e){return`

        <img
            src="/WDD330-course-repo/${e.image.replace(/^\/+/,``)}"
            alt="${e.name}"
            loading="lazy">


        <h3>
            ${e.name}
        </h3>


        <p>
            ${e.specialty}
        </p>


        <p>
            🌎 ${e.languages.join(` • `)}
        </p>


        <p>
            📍 ${e.location}
        </p>


        <p>
            💻 ${e.session}
        </p>


        <span>
            ⭐ ${e.rating}
        </span>


        <a
            href="/WDD330-course-repo/profile.html?id=${e.id}">

            View Profile

        </a>

    `}function i(e){let t=document.querySelector(`#therapistSearch`),n=document.querySelector(`#featured-container`);!t||!n||t.addEventListener(`submit`,t=>{t.preventDefault();let n=document.querySelector(`#searchInput`).value.toLowerCase(),r=document.querySelector(`#specialty`).value,i=document.querySelector(`#language`).value;a(e.filter(e=>{let t=e.name.toLowerCase().includes(n)||e.specialty.toLowerCase().includes(n),a=r===``||e.specialty===r,o=i===``||e.languages.includes(i);return t&&a&&o}))})}function a(e){let t=document.querySelector(`#featured-container`);if(t.innerHTML=``,e.length===0){t.innerHTML=`

<p>
No therapists found.
</p>

`;return}e.forEach(e=>{t.innerHTML+=r(e)})}var o=`modulepreload`,s=function(e){return`/WDD330-course-repo/`+e},c={},l=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function l(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function u(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=l(t.map(t=>{if(t=s(t,n),t=u(t),t in c)return;c[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:o,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},u=document.querySelector(`#header`);u&&(u.innerHTML=t());var d=document.querySelector(`#footer`);d&&(d.innerHTML=n());var f=document.querySelector(`#themeToggle`);localStorage.getItem(`darkMode`)===`enabled`&&document.body.classList.add(`dark`),f&&(document.body.classList.contains(`dark`)&&(f.textContent=`☀️`),f.addEventListener(`click`,()=>{document.body.classList.toggle(`dark`);let e=document.body.classList.contains(`dark`);localStorage.setItem(`darkMode`,e?`enabled`:`disabled`),f.textContent=e?`☀️`:`🌙`})),i(e),document.querySelector(`#profile-container`)&&l(()=>import(`./profile-BwUrUMYC.js`).then(e=>e.t),[]),document.querySelector(`#about-stats-container`)&&l(()=>import(`./about-DyAAk5tL.js`),[]);export{e as n,r as t};