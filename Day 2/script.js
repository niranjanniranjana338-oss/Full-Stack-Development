
function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "nenu" && password === "200711") {

        document.getElementById("message").innerHTML =
            "Login Successful! Welcome Student.";

    } else {

        document.getElementById("message").innerHTML =
            "Invalid Username or Password!";
    }
}