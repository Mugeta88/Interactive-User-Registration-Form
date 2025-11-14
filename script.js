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
        usernameError.textContent === "";
    }
});



email.addEventListener("input", function () {
    if (email.value.trim() === "") {
        emailError.textContent = "Email is required.";
    } else if (email.validity.typeMismatch) {
        emailError.textContent = "Please enter a valid email (e.g. name@example.com)."
    } else {
        emailError.textContent = "";
    };
})



password.addEventListener("input", function () {
    let userPassword = password.value;
    let valid = userPassword.length >= 8 && /[A-Z]/.test(userPassword) && /[a-z]/.test(userPassword) && /[0-9]/.test(userPassword);

    if (!valid) {
        passwordError.textContent = "Password must be 8+ characters long and include uppercase letter, lowercase letter, and number."
    } else {
        passwordError.textContent = "";
    }
});



confirmPassword.addEventListener("input", function () {
    if (confirmPassword.value !== password.value) {
        confirmPasswordError.textContent = "Passwords do not match.";
    } else {
        confirmPasswordError.textContent = "";
    }
});


registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;

    if (username.value === "") {
        usernameError.textContent = "Username is required";
        isValid = false;
        username.focus();
    }


    if (email.value === "" || email.validity.typeMismatch) {
        emailError.textContent = "Please enter a valid email.";
        if (isValid) email.focus();
        isValid = false;
    }


    let userPassword2 = password.value;
    let valid2 = userPassword2.length >= 8 && /[A-Z]/.test(userPassword2) && /[a-z]/.test(userPassword2) && /[0-9]/.test(userPassword2);

    if (!valid2) {
        passwordError.textContent = "Password must be 8+ characters long and include uppercase letter, lowercase letter, and number.";
        if (isValid) password.focus();
        isValid = false;
    }


    if (confirmPassword.value !== password.value) {
        confirmPasswordError.textContent = "Passwords do not match.";
        if (isValid) confirmPassword.focus();
        isValid = false;
    }


    if (isValid) {
        localStorage.setItem("username", username.value);
        alert("Registration successful!");
        registrationForm.requestFullscreen();
    }
    
})