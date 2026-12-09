const projects = [
    {
        imgl: "images/p1.png",
        name: "Expense Tracker",
        description: "Track daily expenses.",
        tech: "HTML, CSS, JS",
        link: ""
    },
    {
        imgl: "images/p2.png",
        name: "Portfolio",
        description: "My personal portfolio.",
        tech: "HTML, CSS, JS",
        link: "https://madhulika-jalla.github.io/Madhulika/"
    },
    {
        imgl: "images/p3.png",
        name: "SIH",
        description: "Government projects portfolio.",
        tech: "HTML, CSS, JS, Node.js",
        link: ""
    }
];

const container = document.querySelector(".projects-container");

projects.forEach(project => {

    // Creating a div
    const card = document.createElement("div");

    // Adding CSS class
    card.classList.add("project-card");

    // Adding project information
    card.innerHTML = `
        <img src="${project.imgl}" width="200">
        <h3>${project.name}</h3>
        <p>${project.description}</p>
        <h5>${project.tech}</h5>
        <a href="${project.link}">View Project</a>
    `;

    // Adding card to container
    container.appendChild(card);

});