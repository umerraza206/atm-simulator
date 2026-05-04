const balanceText = document.querySelector("#balance-Text")

function withdrawAmount() {
    const depositInput = localStorage.getItem("depositInput")
    const balance = localStorage.getItem("balance")
    console.log(typeof "balance");
    
    balanceText.textContent = Number(balance) + Number(depositInput)
}
withdrawAmount() 