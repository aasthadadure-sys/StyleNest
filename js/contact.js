
// ===================================
// STYLENEST - CONTACT PAGE JAVASCRIPT
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");
    const contactSuccess = document.getElementById("contactSuccess");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const formData = {
            name: document.getElementById("contactName").value.trim(),
            email: document.getElementById("contactEmail").value.trim(),
            subject: document.getElementById("contactSubject").value.trim(),
            message: document.getElementById("contactMessage").value.trim(),
            date: new Date().toLocaleString()
        };

        // Save message in localStorage (frontend demo)
        let messages = JSON.parse(
            localStorage.getItem("styleNestMessages")
        ) || [];

        messages.push(formData);

        localStorage.setItem(
            "styleNestMessages",
            JSON.stringify(messages)
        );

        // Show success message
        if (contactSuccess) {
            contactSuccess.textContent =
                "Thank you, " + formData.name +
                "! Your message has been submitted successfully.";

            contactSuccess.style.display = "block";
        }

        // Reset form
        contactForm.reset();

    });

});
