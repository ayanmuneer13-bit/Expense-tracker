document.addEventListener("DOMContentLoaded", () => {
  const expenseForm = document.getElementById("expense-form");
  const expenseNameInput = document.getElementById("expense-name");
  const expenseAmountInput = document.getElementById("expense-amount");
  const expenseList = document.getElementById("expense-list");
  const totalAmountDisplay = document.getElementById("total-amount");

  let expenses = JSON.parse(localStorage.getItem("expenses")) || []
  renderExpenses()
  let totalAmount = calculateTotalAmount();

  //Grabbing Input
  expenseForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let expenseName = expenseNameInput.value.trim();
    let expenseAmount = parseInt(expenseAmountInput.value.trim());
    if (typeof expenseName === "string" && expenseAmount > 0) {
      const expense = {
        id: Date.now(),
        name: expenseName,
        amount: expenseAmount,
      };
      expenses.push(expense);
      expenseNameInput.value = "";
      expenseAmountInput.value = "";
      saveExpenses();
      updateTotalAmount();
      renderExpenses();
    }
  });
  function calculateTotalAmount() {
    let tA = 0;
    expenses.forEach((expense) => {
      tA = tA + expense.amount;
    });
    return tA;
  }
  function updateTotalAmount() {
    totalAmount = calculateTotalAmount();
    totalAmountDisplay.textContent = `${totalAmount}`;
  }
  function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses))
  }
  function renderExpenses(){
    expenseList.innerHTML = ""
    expenses.forEach((e) => {
      li = document.createElement("li")
      li.innerHTML = `
      <span>${e.name} - $${e.amount}</span>
      <button data-id="${e.id}">Delete</button>
      `
      expenseList.appendChild(li)
    })
  }
  expenseList.addEventListener('click', (e)=>{
    if (e.target.tagName ==="BUTTON") {
      const expenseId = parseInt(e.target.getAttribute("data-id")); 
     expenses = expenses.filter((expense) => expense.id !==expenseId)
    }
    saveExpenses()
    renderExpenses()
    updateTotalAmount()
  })
});
