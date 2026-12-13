const form = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");

let expenses = [];

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const expense = {
        id: Date.now(),
        name: document.getElementById("expense-name").value,
        amount: Number(document.getElementById("expense-amount").value),
        category: document.getElementById("expense-category").value,
        paid: document.getElementById("expense-paid").checked,
    };

    expenses.push(expense);
    renderExpenses();
    form.reset();
});

function renderExpenses() {
    expenseList.innerHTML = expenses
        .map(
            (expense) => `
                <li class="expense-item">
                    <h3>${expense.name}</h3>
                    <p>${expense.category}</p>
                    <p>$${expense.amount.toFixed(2)}</p>
                    <p>${expense.paid ? "Paid" : "Planned"}</p>
                </li>
            `
        )
        .join("");
}