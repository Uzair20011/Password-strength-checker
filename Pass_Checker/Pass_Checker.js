function checkPasswordStrength(password) {
    let strength = 0;

   
    if (password.length >= 8) strength++;

    if (/[a-z]/.test(password)) strength++;

    if (/[A-Z]/.test(password)) strength++;

    if (/[0-9]/.test(password)) strength++;

    if (/[^A-Za-z0-9]/.test(password)) strength++;

    switch (strength) {
        case 0:
        case 1:
            return "Very Weak";
        case 2:
            return "Weak";
        case 3:
            return "Moderate";
        case 4:
            return "Strong";
        case 5:
            return "Very Strong";
    }
}
let password = "Uzair@123";
console.log(`Password: ${password}`);
console.log(`Strength: ${checkPasswordStrength(password)}`);
