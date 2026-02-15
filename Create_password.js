const passwordBox = document.getElementById("password");
const generateBtn = document.getElementById("generate-btn");
const copyBtn = document.getElementById("copy-btn");

const length = 15;

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*_+~?|=,.[]{}";

const allChars = upperCase + lowerCase + numbers + symbols;

function createPassword(){
    let password = "";

    // Ensure at least one of each type
    password += upperCase[Math.floor(Math.random() * upperCase.length)];
    password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += symbols[Math.floor(Math.random() * symbols.length)];

    // Fill remaining length
    while(password.length < length){
        password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    passwordBox.value = password;
}

function copyPassword(){
    if(passwordBox.value === ""){
        alert("Generate password first!");
        return;
    }

    navigator.clipboard.writeText(passwordBox.value);
    alert("Password copied!");
}

generateBtn.addEventListener("click", createPassword);
copyBtn.addEventListener("click", copyPassword);
