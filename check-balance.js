const balanceText = document.querySelector("#balance-Text")
const checkBalance = () => {
    const balance = localStorage.getItem("balance")
    balanceText.textContent = balance
}
function init() {
    const localPin = localStorage.getItem("isLogin")
    if (!localPin) {
        window.location.href = "http://127.0.0.1:5500/"
    }
}
function returnPage() {
    window.location.href = "http://127.0.0.1:5500/atm-option.html"
}
checkBalance()
init()