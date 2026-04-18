const updatefname = document.getElementById('firstName');
const updatelname = document.getElementById('lastName');
const error = document.getElementById('error');
const success = document.getElementById('success');
const errorprofile = document.getElementById('errorprofile');
const successprofile = document.getElementById('successprofile');

const oldpassword = document.getElementById('oldPassword'); 
const newpassword = document.getElementById('newPassword');
const confirmpassword = document.getElementById('confirmPassword');

const updatePasswordBtn = document.getElementById('updatePassword');
const updateProfileBtn = document.getElementById('updateProfile');

let currUser = JSON.parse(localStorage.getItem('currUser'));

if (!currUser) {
    window.location.href = '../login/login.html';
} else {
    let users = JSON.parse(localStorage.getItem('users') ?? '[]');
    let userIndex = users.findIndex((user) => user.email === currUser.email);
    
  
    if (userIndex !== -1) {
        updatefname.value = users[userIndex].fname;
        updatelname.value = users[userIndex].lname;
    }


    updateProfileBtn.addEventListener('click', (e) => {
        e.preventDefault();
        errorprofile.textContent = '';
        successprofile.textContent = '';
        
        if (userIndex !== -1) {
            users[userIndex].fname = updatefname.value;
            users[userIndex].lname = updatelname.value;
            localStorage.setItem('users', JSON.stringify(users));
            
            successprofile.textContent = 'Profile updated successfully!';
            updatefname.value=''
            updatelname.value=''
           
        } else {
            errorprofile.textContent = 'Error updating profile. Please try again.';
        }
    });

   
    updatePasswordBtn.addEventListener('click', (e) => {
        e.preventDefault();
        error.textContent = '';
        success.textContent = '';

        
        if (!oldpassword.value || !newpassword.value || !confirmpassword.value) {
            error.textContent = "Please fill out all password fields.";
            return; 
        }

       
        if (oldpassword.value === users[userIndex].password) {
            
            if (newpassword.value === confirmpassword.value) {
                
                users[userIndex].password = newpassword.value;
                localStorage.setItem('users', JSON.stringify(users));
                
                success.textContent = 'Password updated successfully!';
                
                
                oldpassword.value = '';
                newpassword.value = '';
                confirmpassword.value = '';
            } else {
                error.textContent = 'New passwords do not match.';
            }

        } else {
            error.textContent = 'Current password is incorrect.';
        }
    });
}