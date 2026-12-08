
const projects = [
    { title: "Bio Page", description: "My first HTML and CSS page." },
    { title: "Responsive Nav", description: "A flexbox nav bar that adapts." },
    { title: "Grid Gallery", description: "Cards laid out with CSS Grid." },
    { title: "Contact Form", description: "A form with validation." }
];

// PROJECTS SECTION
const grid = document.querySelector("#projectsGrid");

if (grid) {

    projects.forEach(function (project) {

        const card = document.createElement("div");

        card.className = "project-card";
       card.addEventListener("click", function () {
    alert("You selected: " + project.title);
}); 

        card.innerHTML = "<h3>" + project.title + "</h3><p>" + project.description + "</p>";

        grid.appendChild(card);

    });

}

// CONTACT FORM SECTION
const form = document.querySelector("#contactForm");
const message = document.querySelector("#formMessage");

if (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.querySelector("#name").value.trim();

        const text = document.querySelector("#message").value.trim();

        if (name === "" || text.length < 10) {

            message.textContent = "Please enter your name and a message of at least 10 characters.";

            return;

        }

message.textContent = "Thanks, " + name + "! Your message passed validation. This demo form does not send emails.";

        form.reset();

    });

}
