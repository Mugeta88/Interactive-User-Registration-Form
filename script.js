let registrationForm = document.getElementById("registrationForm");

let username = document.getElementById("username");
let usernameError = document.getElementById("usernameError");

let email = document.getElementById("email");
let emailError = document.getElementById("emailError");

let password = document.getElementById("password");
let passwordError = document.getElementById("passwordError");

let confirmPassword = document.getElementById("confirmPassword");
let confirmPasswordError = document.getElementById("confirmPasswordError");


window.addEventListener("DOMContentLoaded", () => {
    const savedName = localStorage.getItem("username");
    if (savedName) {
        username.value = savedName;
    }
})


username.addEventListener("input", function () {
    if (username.value.trim() === "") {
        usernameError.textContent = "Username is required";
    } else {
        usernameError === "";
    }
});



email.addEventListener("input", function () {
    if (email.value.trim() === "") {
        emailError.textContent = "Email is required.";
        email.setCustomValidity("Please enter a valid email name@example.com.");
    } else if (email.validity.typeMismatch) {
        emailError.textContent = "Please enter a valid email (e.g. name@example.com)."
    }
})

password.addEventListener("input", function () {
    if (password.validity.typeMismatch) {
        password.setCustomValidity("Please enter a valid password")
    }
})

confirmPassword.addEventListener("input", function () {
    if (confirmPassword === password) {
        confirmPassword.setCustomValidity("Password matches")
    }
})


submit.addEventListener("submit", function (event) {
    event.preventDefault();
})