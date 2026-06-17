const billAmountInput = document.querySelector("#bill-amount");
const tipPercentageInput = document.querySelector("#tip-percentage");
const calculateButton = document.querySelector("#calculate-btn");
const tipAmountText = document.querySelector("#tip-amount");
const totalAmountText = document.querySelector("#total-amount");
const clearButton = document.querySelector("#clear-btn");

//calculate tip
function calculateTip(bill, tipPercentage) {
    let tipAmount = bill * tipPercentage / 100;
    return tipAmount;
}

//calculate total
function calculateTotal(bill, tipAmount) {
    let total = bill + tipAmount;
    return total;
}

//calculate button and add validation + decimal places
calculateButton.addEventListener("click",function() {
    let bill = Number(billAmountInput.value);
    let tipPercentage = Number(tipPercentageInput.value);

    if(bill <= 0 || tipPercentage < 0) {
        alert("Please enter a valid bill amount and tip percentage.");
        return;
    }

    let tipAmount = calculateTip(bill, tipPercentage);
    let totalAmount = calculateTotal(bill, tipAmount);

    tipAmountText.textContent = `Tip amount: RM${tipAmount.toFixed(2)}`;
    totalAmountText.textContent = `Total amount:RM${totalAmount.toFixed(2)}`;
});

//clear-all button
clearButton.addEventListener("click", function() {
    billAmountInput.value = "";
    tipPercentageInput.value = "";

    tipAmountText.textContent = "Tip amount: RM0";
    totalAmountText.textContent = "Total amount: RM0";
})