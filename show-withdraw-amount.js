const balanceText = document.querySelector("#balance-Text")
// const withdrawToast = document.querySelector("#withdraw-Toast")


function showAmount() {
    const inputValue = localStorage.getItem("inputValue")
    const balance = localStorage.getItem("balance")
    if (Number(inputValue) > balance) {
        balanceText.textContent = "insufficient Balance"
        balanceText.style.color = "red"
    } else {
        balanceText.textContent = balance - Number(inputValue)
        // withdrawToast.classList.add("show")
    }
}
function returnPage() {
    window.location.href = "http://127.0.0.1:5500/atm-option.html"
}
showAmount()