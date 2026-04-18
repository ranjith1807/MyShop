const email = document.getElementById("email");
const password = document.getElementById("password");
const error = document.getElementById("error");
const success = document.getElementById("success");


const loginForm = document.getElementById("login-form");


function generateToken() {
    
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

loginForm.addEventListener("submit", (e) => {
    e.preventDefault(); 

    
    error.textContent = "";
    success.textContent = "";

  
    let users = JSON.parse(localStorage.getItem('users') ?? '[]');

  
    let user = users.find((u) => u.email === email.value);

    if (!user) {
        
        error.textContent = "User not found. Please check your email or sign up.";
        return; 
    }

    if (user.password === password.value) {
        success.textContent = "Login successful! Redirecting...";
        
        
        localStorage.setItem('currUser', JSON.stringify({
            email: email.value,
            password:password.value,
            token: generateToken()
        }));

        
        setTimeout(() => {
            window.location.href = '../shop/shop.html';
        }, 1000);

    } else {
        
        error.textContent = "Incorrect password.";
    }
});