function signup() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.push({
        name,
        email,
        password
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
        document.getElementById("dashboard").style.display = "block";
        document.getElementById("count").innerText = students.length;
        alert("Login Successful!");
    } else {
        alert("Invalid Email or Password");
    }
}

function togglePassword() {
    let pass = document.getElementById("password");
    pass.type = pass.type === "password" ? "text" : "password";
}

function toggleLoginPassword() {
    let pass = document.getElementById("loginPassword");
    pass.type = pass.type === "password" ? "text" : "password";
}