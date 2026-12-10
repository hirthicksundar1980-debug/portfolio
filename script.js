
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;

        const status = document.getElementById("form-status");

        status.textContent =
            `Thank you, ${name}! Your form has been submitted successfully.`;

        contactForm.reset();

    });

}
