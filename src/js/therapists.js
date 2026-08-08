import { createTherapistCard } from "../components/TherapistCard.js";


export async function loadTherapists() {


    try {


        const response = await fetch(
            "/src/data/therapists.json"
        );


        const therapists = await response.json();



        displayTherapists(therapists);



        return therapists;



    } catch(error) {


        console.error(
            "Error loading therapists:",
            error
        );


    }


}






export function displayTherapists(therapists) {



    const container = document.querySelector(
        "#therapist-container"
    );



    if(!container){

        return;

    }





    container.innerHTML = "";






    therapists.forEach((therapist)=>{



        container.innerHTML += 
        createTherapistCard(therapist);



    });



}