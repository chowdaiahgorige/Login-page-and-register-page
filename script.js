

let registerButton = document.getElementById("registerButton");

if (registerButton) {

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let password = document.getElementById("password");
    let confirmPassword = document.getElementById("confirmPassword");
    let msg = document.querySelector("h3");

    registerButton.addEventListener("click", function (e) {
        e.preventDefault();

        let nameRegex = /^[A-Za-z ]{3,20}$/;
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%&!]).{8,}$/;

       
        if (!nameRegex.test(name.value.trim())) {
            msg.innerText = "Please enter a valid name.";
            return;
        }

       
        if (!emailRegex.test(email.value.trim())) {
            msg.innerText = "Please enter a valid email.";
            return;
        }

       
        if (!passwordRegex.test(password.value.trim())) {
            msg.innerText =
                "Password must contain uppercase, lowercase, number, special character and be at least 8 characters.";
            return;
        }

        
        if (password.value !== confirmPassword.value) {
            msg.innerText = "Passwords do not match.";
            return;
        }

        
        localStorage.setItem("name", name.value.trim());
        localStorage.setItem("email", email.value.trim());
        localStorage.setItem("password", password.value);

        msg.innerText = "Registration Successful!";

        
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1000);
    });
}


let logbtn = document.getElementById("logbtn");

if (logbtn) {

    let logemail = document.getElementById("logemail");
    let logpswd = document.getElementById("logpswd");
    let logmsg = document.querySelector("h3");
    let form = document.querySelector(".form");

    logbtn.addEventListener("click", function (e) {
        e.preventDefault();

        let savedEmail = localStorage.getItem("email");
        let savedPassword = localStorage.getItem("password");
        let savedName = localStorage.getItem("name");

       
        if (logemail.value.trim() !== savedEmail) {
            logmsg.innerText = "Email is incorrect.";
            return;
        }

     
        if (logpswd.value !== savedPassword) {
            logmsg.innerText = "Password is incorrect.";
            return;
        }

       
        logmsg.innerText = "Login Successful! You can leave now.";

       
        

        
        
    });
}