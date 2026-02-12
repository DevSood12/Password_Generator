const passBox = document.getElementById("password");

const length = 12;
const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lower = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "@#$%^&()_+|}{<>?-=";

const allChars = upper + lower + numbers + symbols;

function shuffleString(str) {
    return str
        .split("")
        .sort(() => Math.random() - 0.5)
        .join("");
}

function createPass() {
    let password = "";

    // Ensure at least one from each category
    password += upper[Math.floor(Math.random() * upper.length)];
    password += lower[Math.floor(Math.random() * lower.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += symbols[Math.floor(Math.random() * symbols.length)];

    while (password.length < length) {
        password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    passBox.value = shuffleString(password);
}

async function copyPass() {
    if (!passBox.value) return;

    try {
        await navigator.clipboard.writeText(passBox.value);
        alert("Password copied to clipboard!");
    } catch (err) {
        console.error("Copy failed", err);
    }
}
