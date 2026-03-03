var passwordInput = document.getElementById("password");

passwordInput.addEventListener("input", checkStrength);

function checkStrength() {
    var password = passwordInput.value;
    var strengthText = document.getElementById("strength");
    var tips = document.getElementById("tips");

    var strength = 0;
    var feedback = [];

    if (password.length >= 8) {
        strength++;
    } else {
        feedback.push("• Use at least 8 characters");
    }

    if (/[A-Z]/.test(password)) {
        strength++;
    } else {
        feedback.push("• Add at least one uppercase letter");
    }

    if (/[0-9]/.test(password)) {
        strength++;
    } else {
        feedback.push("• Include at least one number");
    }

    if (/[@$!%*?&]/.test(password)) {
        strength++;
    } else {
        feedback.push("• Add a special character (@$!%*?&)");
    }

    if (password.length === 0) {
        strengthText.innerHTML = "";
        tips.innerHTML = "";
        return;
    }

    if (strength <= 1) {
        strengthText.innerHTML = "Weak ❌";
        strengthText.style.color = "red";
    }
    else if (strength === 2) {
        strengthText.innerHTML = "Medium ⚠";
        strengthText.style.color = "orange";
    }
    else {
        strengthText.innerHTML = "Strong ✅";
        strengthText.style.color = "lightgreen";
    }

    tips.innerHTML = feedback.join("<br>");
}