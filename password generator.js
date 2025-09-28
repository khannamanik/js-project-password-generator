var lowerdata = "abcdefghijklmnopqrstuvwxyz";
var upperdata = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var numdata = "0123456789";
var symboldata = "~!@#$%^&*()-_";

var upper = document.querySelector("#upper input[type='checkbox']");
var lower = document.querySelector("#lower input[type='checkbox']");
var number = document.querySelector("#number input[type='checkbox']");
var symbolCheckbox = document.querySelector("#symbol input[type='checkbox']");
var input = document.querySelector("#stream");
var passwordLength = document.querySelector("#password input[type='number']");
var button = document.querySelector("#symbol button");
var icon = document.querySelector("i");

function generateCharacter(data) {
    return data[Math.floor(Math.random() * data.length)] ;
}
function generate(password = "") {
    // Base case: if password length reaches desired length, return the generated password
    

    // Generate characters based on selected criteria
    if (upper.checked) {
        password += generateCharacter(upperdata);
    }
    if (lower.checked) {
        password += generateCharacter(lowerdata);
    }
    if (symbolCheckbox.checked) {
        password += generateCharacter(symboldata);
    }
    if (number.checked) {
        password += generateCharacter(numdata);
    }

if (password.length >= passwordLength.value) {
        input.value = password;
        console.log(password);
        return;
    }
    // Recursively call generate until the password length matches the input length
    generate(password);
}

button.addEventListener("click", function() {
    generate();
});

icon.addEventListener("click", function() {
    // Copy generated password to clipboard
    input.select();
    document.execCommand("copy");
    alert("Password copied to clipboard: " + input.value);
});
