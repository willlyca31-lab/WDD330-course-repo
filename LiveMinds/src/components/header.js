
export function createHeader() {

    const base = import.meta.env.BASE_URL;

    return `

        <nav class="navbar">


            <!-- Logo -->

            <a
                href="${base}"
                class="logo">


                <img
                    src="${base}images/logo/logo.jpg"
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

                    <a href="${base}">

                        Home

                    </a>

                </li>


                <li>

                    <a href="${base}directory.html">

                        Directory

                    </a>

                </li>


                <li>

                    <a href="${base}profile.html">

                        Profile

                    </a>

                </li>


                <li>

                    <a href="${base}about.html">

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

    `;
}
