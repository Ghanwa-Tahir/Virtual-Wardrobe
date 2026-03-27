function B1(event) {
    event.preventDefault();  // Prevent form submission to handle via JavaScript

    var userName = document.getElementById("UserName").value;
    var email = document.getElementById("Email").value;
    var password = document.getElementById("Password").value;
    var confirmPassword = document.getElementById("ConfirmPassword").value;

    if (userName.length < 4 || userName.length > 15) {
        alert("Username must be between 4 and 15 characters.");
        return false;
    }
    if (userName.match(/[^a-zA-Z]/)) {
        alert("Username can only contain letters.");
        return false;
    }

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        alert("Invalid email format.");
        return false;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return false;
    }

    if (!userName || !email || !password || !confirmPassword) {
        alert("Please fill in all required fields.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords did not match. Try again.");
        return false;
    }

    var userData = {
        userName: userName,
        email: email,
        password: password
    };

    fetch('http://localhost:3000/api/users/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
    })
    .then(response => response.json())
    .then(data => {
        if (data.message === 'User registered successfully!') {
            window.alert("Register Successfully!");
            setTimeout(function () {
                window.location.href = 'home.html';
            }, 1000);
        } else {
            alert(data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Registration failed. Please try again later.');
    });

    return true;
}

function B2(event) {
    event.preventDefault();  // Prevent form submission to handle via JavaScript

    var email = document.getElementById("Emal").value.trim();
    var password = document.getElementById("Pasword").value.trim();

    if (!email) {
        alert("Please enter your email.");
        return;
    }

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Invalid email format. Please enter a valid email.");
        return;
    }

    if (!password) {
        alert("Please enter your password.");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return;
    }

    var loginData = {
        email: email,
        password: password
    };

    fetch('http://localhost:3000/api/users/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData),
    })
    .then(response => response.json())
    .then(data => {
        if (data.message === 'Login successful!') {
            alert("Login Successful!");
            setTimeout(function () {
                window.location.href = 'home.html';
            }, 1000);
        } else {
            alert(data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Login failed. Please try again later.');
    });

    return true;
}
