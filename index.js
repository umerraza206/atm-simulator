const CorrectPin = 1234;
const inputBox = document.querySelector("#input-box")
const pinBox = inputBox.children
const loginToast = document.querySelector("#liveToast")
const errorToast = document.querySelector("#liveToastError")
const atmMain = document.querySelector("#atm-login")
const atmOption = document.querySelector("#atm-options")
const atmBalance = document.querySelector("#atm-balance")
const depositAmount = document.querySelector("#deposit-balance")
const depositInput = document.querySelector("#deposit-input")
const depositToast = document.querySelector("#deposit-Toast")
const withdrawAmount = document.querySelector("#withdraw-balance")
const withdrawInput = document.querySelector("#withdraw-input")
const withdrawToast = document.querySelector("#withdraw-Toast")


function handleButton(num) {
    for (let index = 0; index < pinBox.length; index++) {
        const pinInput = pinBox[index];
        if (!pinInput.value) {
            pinInput.value = num
            break;
        }
    }
}
function removeButton() {
    for (let index = pinBox.length - 1; index >= 0; index--) {
        const pinInput = pinBox[index];
        if (pinInput.value) {
            pinInput.value = ""
            break;
        }
    }
}

const checkPin = () => {
    const userInput = pinBox[0].value + pinBox[1].value + pinBox[2].value + pinBox[3].value
    console.log(userInput);
    if (CorrectPin === Number(userInput)) {
        localStorage.setItem("isLogin", "true")
        loginToast.classList.add("show")
        localStorage.setItem("balance","10000")
        window.location.href = "http://127.0.0.1:5500/atm-option.html";
    } else {
        liveToastError.classList.add("show")
    }
}
function loginAtm() {
    const checkpin = localStorage.getItem("isLogin")
    if (checkpin) {
        window.location.href = "http://127.0.0.1:5500/atm-option.html";
    }
}


loginAtm()