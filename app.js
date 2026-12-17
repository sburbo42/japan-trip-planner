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

expenseList.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    const id = Number(button.dataset.id);

    if (button.classList.contains("delete-expense")) {
        expenses = expenses.filter((expense) => expense.id !== id);
    }
    else if (button.classList.contains("toggle-paid")) {
        const expense = expenses.find((expense) => expense.id === id);
        expense.paid = !expense.paid
    }

    renderExpenses();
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
                    <button class="toggle-paid" data-id="${expense.id}">
                        ${expense.paid ? "Mark as Planned" : "Mark as Paid"}
                    </button>
                    <button class="delete-expense" data-id="${expense.id}">
                        Delete
                    </button>
                </li>
            `
        )
        .join("");
}