function validateForm() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let mobile = document.getElementById("mobile").value;

    if(name=="" || email=="" || password=="" || mobile=="") {
        alert("All fields are required");
        return false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)) {
        alert("Enter a valid email address");
        return false;
    }

    if(password.length < 8) {
        alert("Password must contain at least 8 characters");
        return false;
    }

    let mobilePattern = /^[0-9]{10}$/;
    if(!mobilePattern.test(mobile)) {
        alert("Enter a valid 10-digit mobile number");
        return false;
    }

    alert("Registration Successful!");
    return true;
}
