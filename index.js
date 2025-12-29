
const passwordLength = 15

let password1 = document.getElementById("password1")
let password2 = document.getElementById("password2")
let string = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-="

function generatePassword() {
    let password = ""
    for (let i = 0; i < passwordLength; i++) {
        let randomNumber = Math.floor(Math.random() * string.length)
        password += string[randomNumber]
    }
    return password
}
function changetext() {
    let x = generatePassword()
    password1.textContent = x
    x = generatePassword()
    password2.textContent = x
}

function copyToClipboard(elementId) {
    const textToCopy = document.getElementById(elementId).innerText;
    if (textToCopy === "") return;

    navigator.clipboard.writeText(textToCopy).then(() => {
        showToast();
    });
}
function showToast() {
    const toast = document.getElementById("toast");
    toast.className = "toast-notification show";
    setTimeout(function () {
        toast.className = toast.className.replace("show", "");
    }, 2000);
}


changetext()


