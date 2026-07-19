document.getElementById("registerForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let phone=document.getElementById("phone").value;
    let password=document.getElementById("password").value;
    let confirmPassword=document.getElementById("confirmPassword").value;
    let accountType=document.getElementById("accountType").value;

    if(name==="" || email==="" || phone==="" || password==="" || confirmPassword==="" || accountType===""){

        alert("Please fill all fields.");

        return;
    }

    if(password!==confirmPassword){

        alert("Passwords do not match.");

        return;
    }

    alert("Registration Successful!");

    window.location.href="login.html";

});