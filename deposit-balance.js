const depositInput = document.querySelector("#deposit-input")


const sucessfulDeposit = () => {
    let depositField = depositInput.value
    localStorage.setItem("depositInput",depositField)
    // balanceText.textContent = balance + Number(depositInput.value)
}