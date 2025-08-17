function showRegister() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'block';
}
function showLogin() {
    document.getElementById('register-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
}

function validateLogin(event) {
    event.preventDefault()
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    const messageDiv = document.getElementById('login-message');
    const validUsername = "mahmoudgamal2662005@gmail.com";
    const validPassword = "mahmoud2662005";

    if (username === validUsername && password === validPassword) {
        messageDiv.textContent = "Login successful! Welcome, Mahmoud!";
        messageDiv.className = "message success show";
        setTimeout(() => {
                    window.location.href = 'index.html';
                },0);
    } else {
        messageDiv.textContent = "Invalid username or password.";
        messageDiv.className = "message error show";
    }

    setTimeout(() => {
        messageDiv.className = "message";
    }, 5000);

    return false;
}