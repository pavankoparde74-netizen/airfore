// Scroll to application form

function scrollToApplication() {
    document.getElementById("application").scrollIntoView({
        behavior: "smooth"
    });
}


// Application form

const form = document.getElementById("applicationForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get values

    const name = document.getElementById("name").value.trim();
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;
    const category = document.getElementById("category").value;

    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();

    const state = document.getElementById("state").value;
    const pincode = document.getElementById("pincode").value.trim();

    const qualification =
        document.getElementById("qualification").value;

    const passingYear =
        document.getElementById("passingYear").value;

    const percentage =
        document.getElementById("percentage").value;

    const entry =
        document.getElementById("entry").value;

    const photo =
        document.getElementById("photo").files.length;

    const certificate =
        document.getElementById("certificate").files.length;

    const declaration =
        document.getElementById("declaration").checked;


    // Validation

    if (
        !name ||
        !dob ||
        !gender ||
        !category ||
        !mobile ||
        !email ||
        !address ||
        !state ||
        !pincode ||
        !qualification ||
        !passingYear ||
        !percentage ||
        !entry
    ) {
        alert("Please fill in all required fields.");
        return;
    }


    // Mobile validation

    const mobilePattern = /^[6-9][0-9]{9}$/;

    if (!mobilePattern.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }


    // Email validation

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }


    // PIN validation

    const pinPattern = /^[0-9]{6}$/;

    if (!pinPattern.test(pincode)) {
        alert("Please enter a valid 6-digit PIN code.");
        return;
    }


    // Percentage validation

    if (percentage < 0 || percentage > 100) {
        alert("Percentage must be between 0 and 100.");
        return;
    }


    // File validation

    if (photo === 0) {
        alert("Please upload your passport photo.");
        return;
    }

    if (certificate === 0) {
        alert("Please upload your educational certificate.");
        return;
    }


    // Declaration

    if (!declaration) {
        alert("Please accept the declaration.");
        return;
    }


    // Generate application number

    const applicationNumber =
        "IAF" +
        new Date().getFullYear() +
        Math.floor(100000 + Math.random() * 900000);


    // Display success message

    successMessage.style.display = "block";

    successMessage.innerHTML = `
        <h3>Application Submitted Successfully!</h3>
        <p><strong>Candidate Name:</strong> ${name}</p>
        <p><strong>Application Number:</strong>
        ${applicationNumber}</p>
        <p><strong>Entry:</strong> ${entry}</p>
        <p>Please keep your application number for this demo.</p>
    `;


    // Scroll to message

    successMessage.scrollIntoView({
        behavior: "smooth"
    });

});


// Reset message when form is reset

form.addEventListener("reset", function() {

    successMessage.style.display = "none";
    successMessage.innerHTML = "";

});