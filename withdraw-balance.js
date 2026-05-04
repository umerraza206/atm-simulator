const withdrawInput = document.querySelector("#withdraw-input")

const sucessfulWithdraw = () => {
    
    const inputField = withdrawInput.value
    localStorage.setItem("inputValue",inputField)
}
function returnPage() {
    window.location.href = "http://127.0.0.1:5500/atm-option.html"
}