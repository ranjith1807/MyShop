const fname = document.getElementById("firstName");
const lname = document.getElementById("lastName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const error = document.getElementById("error");
const success = document.getElementById("success");


const signupForm = document.getElementById("signup-form");


signupForm.addEventListener("submit", (e) => {
    e.preventDefault(); 
    
    error.textContent = "";
    success.textContent = "";


    if (password.value === confirmPassword.value) {
        let users = JSON.parse(localStorage.getItem("users") ?? "[]");
        let filteredUsers = users.filter((user) => user.email === email.value);
        
        if (filteredUsers.length > 0) {
            error.textContent = "User already exists";
        } else {
         
            users.push({
                email: email.value,
                password: password.value, 
                fname: fname.value,
                lname: lname.value,
            });
            localStorage.setItem("users", JSON.stringify(users));
            
            
            fname.value = "";
            lname.value = "";
            email.value = "";
            password.value = "";
            confirmPassword.value = "";
            success.textContent = "Account created successfully! Redirecting...";
            
          
            setTimeout(() => {
                window.location.href = '../login/login.html';
            }, 1500);
        }
    } else {
        error.textContent = "Passwords do not match";
    }
});