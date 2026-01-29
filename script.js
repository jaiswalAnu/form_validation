const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

// Show error
function showError(input, message) {
    const formGroup = input.parentElement;
    formGroup.className = "form-group error";
    formGroup.querySelector("small").innerText = message;
    formGroup.querySelector("small").style.visibility = "visible";
}

// Show success
function showSuccess(input) {
    const formGroup = input.parentElement;
    formGroup.className = "form-group success";
    formGroup.querySelector("small").style.visibility = "hidden";
}

// Email validation (Regex)
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Password strength
function isStrongPassword(password) {
    return password.length >= 6;
}

// Real-time validation
nameInput.addEventListener("input", () => {
    if (nameInput.value.trim() === "") {
        showError(nameInput, "Name is required");
    } else {
        showSuccess(nameInput);
    }
});

emailInput.addEventListener("input", () => {
    if (!isValidEmail(emailInput.value)) {
        showError(emailInput, "Invalid email");
    } else {
        showSuccess(emailInput);
    }
});

passwordInput.addEventListener("input", () => {
    if (!isStrongPassword(passwordInput.value)) {
        showError(passwordInput, "Password must be at least 6 characters");
    } else {
        showSuccess(passwordInput);
    }
});

confirmPasswordInput.addEventListener("input", () => {
    if (confirmPasswordInput.value !== passwordInput.value) {
        showError(confirmPasswordInput, "Passwords do not match");
    } else {
        showSuccess(confirmPasswordInput);
    }
});

// Submit validation
form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (
        nameInput.value &&
        isValidEmail(emailInput.value) &&
        isStrongPassword(passwordInput.value) &&
        passwordInput.value === confirmPasswordInput.value
    ) {
        alert("Registration Successful!");
        form.reset();
        document.querySelectorAll(".form-group").forEach(group => {
            group.className = "form-group";
        });
    }
});
