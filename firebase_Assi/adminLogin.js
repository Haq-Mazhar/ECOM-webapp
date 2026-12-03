const adminLogin = document.getElementById("adminLogin");
const email = document.getElementById("email");
const password = document.getElementById("password");

adminLogin.addEventListener("click", function () {

    if (email.value === "admin@admin.com" && password.value === "admin@123") {

        alert("Admin Login Successful!");

        window.location.href = "../dashboard/dashboard.html";

    } else {

        alert("Please Enter Admin Email and Password!");

    }

});