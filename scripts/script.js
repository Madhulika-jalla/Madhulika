// Array of skills

const skills = [ "HTML","CSS","JavaScript","Python","Java","AWS","linux","Git"];


// Selecting the container

const container1 = document.querySelector(".skills-container");


// Generating skill cards

skills.forEach(skill => {

    // Creating a div
    const card = document.createElement("div");

    // Adding CSS class
    card.classList.add("skill-card");

    // Adding skill information
    card.innerHTML = `
        <h3>${skill}</h3>
       
    `;

    // Adding card to container
    container1.appendChild(card);

});