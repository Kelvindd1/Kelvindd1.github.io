// Invoice calculator for the Corner Cup Coffee invoice (BIS 23 Part 2)
//
// start
//    input each item amount, taxRate, otherCosts
//    subtotal = sum of item amounts
//    taxAmount = subtotal * (taxRate / 100)
//    totalCost = subtotal + taxAmount + otherCosts
//    initialPayment = subtotal * 0.5
//    output subtotal, taxAmount, totalCost, initialPayment
// stop

let invoice = document.querySelector(".invoice");
let itemRows = document.getElementById("itemRows");
let message = document.getElementById("invoiceMessage");

// Turns a number field into a number. Blank counts as 0.
// Returns null if the field has letters or a negative number in it.
function readNumber(input) {
  if (input.validity.badInput) {
    return null;
  }
  if (input.value === "") {
    return 0;
  }

  let value = parseFloat(input.value);
  if (isNaN(value) || value < 0) {
    return null;
  }
  return value;
}

function formatMoney(amount) {
  return "$ " + amount.toFixed(2);
}

function updateTotals() {
  let subtotal = 0;
  let hasError = false;

  let amountFields = document.querySelectorAll(".amount");
  for (let i = 0; i < amountFields.length; i++) {
    let amount = readNumber(amountFields[i]);

    if (amount === null) {
      amountFields[i].classList.add("invalid");
      hasError = true;
    } else {
      amountFields[i].classList.remove("invalid");
      subtotal = subtotal + amount;
    }
  }

  let taxRateField = document.getElementById("taxRate");
  let otherCostsField = document.getElementById("otherCosts");
  let taxRate = readNumber(taxRateField);
  let otherCosts = readNumber(otherCostsField);

  taxRateField.classList.toggle("invalid", taxRate === null);
  otherCostsField.classList.toggle("invalid", otherCosts === null);

  if (taxRate === null || otherCosts === null) {
    hasError = true;
  }

  if (hasError) {
    message.textContent = "Amounts, tax rate and other costs must be numbers 0 or higher.";
    return;
  }
  message.textContent = "";

  let taxAmount = subtotal * (taxRate / 100);
  let totalCost = subtotal + taxAmount + otherCosts;

  document.getElementById("subtotal").textContent = formatMoney(subtotal);
  document.getElementById("initialPayment").textContent = formatMoney(subtotal * 0.5);
  document.getElementById("taxAmount").textContent = formatMoney(taxAmount);
  document.getElementById("totalCost").textContent = formatMoney(totalCost);
}

// toISOString() uses UTC time, which shows tomorrow's date in the evening
// here in New York, so the date is built from the local parts instead.
function setDateToToday() {
  let today = new Date();
  let month = String(today.getMonth() + 1).padStart(2, "0");
  let day = String(today.getDate()).padStart(2, "0");
  document.getElementById("invoiceDate").value = today.getFullYear() + "-" + month + "-" + day;
}

function addRow() {
  let rowNumber = itemRows.rows.length + 1;
  let row = document.createElement("tr");

  row.innerHTML =
    '<td><input type="text" aria-label="Item ' + rowNumber + ' description"></td>' +
    '<td class="col-amount"><input type="number" class="amount" min="0" step="0.01" aria-label="Item ' + rowNumber + ' amount"></td>';

  itemRows.appendChild(row);
  row.querySelector("input").focus();
}

function clearInvoice() {
  // Empty everything except the invoice number and tax rate, which carry over to the next invoice
  let fields = invoice.querySelectorAll("input");
  for (let i = 0; i < fields.length; i++) {
    if (fields[i].id !== "invoiceNumber" && fields[i].id !== "taxRate") {
      fields[i].value = "";
    }
  }

  setDateToToday();
  updateTotals();
}

// One listener on the whole invoice catches typing in every field,
// including rows added later with the Add Row button
invoice.addEventListener("input", updateTotals);

document.getElementById("addRowBtn").addEventListener("click", addRow);
document.getElementById("clearBtn").addEventListener("click", clearInvoice);

setDateToToday();
updateTotals();
