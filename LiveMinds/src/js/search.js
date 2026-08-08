import { createTherapistCard } 
from "../components/TherapistCard.js";



export function initializeSearch(therapists){



const form = document.querySelector(
    "#therapistSearch"
);



const container = document.querySelector(
    "#featured-container"
);



if(!form || !container){

    return;

}





form.addEventListener(
"submit",
(event)=>{


event.preventDefault();




const searchValue = 
document.querySelector("#searchInput")
.value
.toLowerCase();




const specialty =
document.querySelector("#specialty")
.value;




const language =
document.querySelector("#language")
.value;






const results = therapists.filter(
(therapist)=>{





const matchesSearch =

therapist.name
.toLowerCase()
.includes(searchValue)

||

therapist.specialty
.toLowerCase()
.includes(searchValue);







const matchesSpecialty =

specialty === ""

||

therapist.specialty === specialty;







const matchesLanguage =

language === ""

||

therapist.languages.includes(language);







return (

matchesSearch &&

matchesSpecialty &&

matchesLanguage

);



}

);





displayResults(results);



});



}






function displayResults(therapists){



const container = document.querySelector(
"#featured-container"
);



container.innerHTML = "";




if(therapists.length === 0){


container.innerHTML = `

<p>
No therapists found.
</p>

`;

return;

}





therapists.forEach(
(therapist)=>{


container.innerHTML += 

createTherapistCard(therapist);



});



}