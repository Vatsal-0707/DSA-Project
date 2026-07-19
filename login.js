// Login Form Validation

document.getElementById("loginForm").addEventListener("submit", function (event) {

    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {

        alert("Please fill in all fields.");
        return;

    }

    alert("Login Successful!");

    window.location.href = "dashboard.html";

});