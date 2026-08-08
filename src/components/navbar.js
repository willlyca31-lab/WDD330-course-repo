export function createNavbar() {

return `


    <nav class="navbar">



        <a href="index.html" class="logo">



            <img 
            src="/images/logo/logo.jpg"
            alt="LiveMinds Logo">



            <span>
                Live<span class="highlight">Minds</span>
            </span>



        </a>





        <button 
        class="menu-button" 
        aria-label="Open Menu">

            ☰

        </button>





        <ul class="nav-links">



            <li>
                <a href="index.html">

                    Home

                </a>
            </li>




            <li>
                <a href="directory.html">

                    Directory

                </a>
            </li>




            <li>
                <a href="profile.html">

                    Profile

                </a>
            </li>




            <li>
                <a href="about.html">

                    About Us

                </a>
            </li>



        </ul>





        <button 
        id="themeToggle" 
        class="theme-button">

            🌙

        </button>



    </nav>


`;

}