function signup() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("students", JSON.stringify(students));

    alert("Signup Successful!");
}
function login() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let students = JSON.parse(localStorage.getItem("students")) || [];

    let user = students.find(
        s => s.email === email && s.password === password
    );

    if (user) {
        alert("Login Successful!");
        document.getElementById("dashboard").style.display = "block";
        document.getElementById("count").innerText = students.length;
    } else {
        alert("Invalid Email or Password");
    }
}

function togglePassword() {
    let password = document.getElementById("password");

    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}

function toggleLoginPassword() {
    let password = document.getElementById("loginPassword");

    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}