const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function(event){

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    
    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please complete all fields.";
        formMessage.style.color = "red";

    } else { 

        formMessage.textContent =
            "Thank you for your inquiry. We appreciate your interest!";

        formMessage.style.color = "green";
        contactForm.reset();

    }

});

contactForm.addEventListener("input", function() {
    formMessage.textContent = "";
});

contactForm.addEventListener("invalid", function() {
    formMessage.textContent = "Please complete all fields.";
    formMessage.style.color = "red";
}, true);

const menuToggle = window.document.getElementById("menu-toggle");

const navLinks = window.document.querySelectorAll(".nav-links a");

if (menuToggle) {

    navLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            menuToggle.checked = false;

        });

    });

}


