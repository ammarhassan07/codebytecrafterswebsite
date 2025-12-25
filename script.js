

function sendMail() {

    let parms = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value,
    };

    emailjs.send("service_u63vc8q", "template_8vt8wwa", parms)
    .then(function(response) {

        // Show success message
        document.getElementById("successMsg").style.display = "block";

        // Change button text
        const btn = document.getElementById("sendBtn");
        btn.innerText = "Sent ✔";
        btn.disabled = true;

        // Optional: reset form
        document.querySelector("form").reset();

    }, function(error) {
        console.log("FAILED...", error);
    });
}
