const form = document.getElementById('transaction-form');
const description = document.getElementById('description');
const amount = document.getElementById('amount');
const type = document.getElementById('type');
const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const transactionList = document.getElementById('transaction-list');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let currentFilter = "all";
let editId = null;

function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function renderTransactions() {
    transactionList.innerHTML = "";

    let filtered = transactions.filter(t =>
        currentFilter === "all" ? true : t.type === currentFilter
    );

    let income = 0;
    let expense = 0;

    filtered.forEach(transaction => {

        const div = document.createElement('div');
        div.classList.add('transaction');
        div.classList.add(
            transaction.type === 'income' ? 'income-item' : 'expense-item'
        );

        div.innerHTML = `
            <span>${transaction.description} - $${transaction.amount}</span>
            <div class="actions">
                <button class="edit-btn" onclick="editTransaction('${transaction.id}')">Edit</button>
                <button class="delete-btn" onclick="deleteTransaction('${transaction.id}')">X</button>
            </div>
        `;

        transactionList.appendChild(div);
    });

    transactions.forEach(t => {
        if (t.type === 'income') income += Number(t.amount);
        else expense += Number(t.amount);
    });

    incomeEl.textContent = "$" + income;
    expenseEl.textContent = "$" + expense;
    balanceEl.textContent = "$" + (income - expense);
}

function setFilter(type) {
    currentFilter = type;
    renderTransactions();
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateLocalStorage();
    renderTransactions();
}

function editTransaction(id) {
    const transaction = transactions.find(t => t.id === id);
    description.value = transaction.description;
    amount.value = transaction.amount;
    type.value = transaction.type;
    editId = id;
}

form.addEventListener('submit', function(e) {
    e.preventDefault();

    if (editId) {
        transactions = transactions.map(t =>
            t.id === editId
                ? { ...t, description: description.value, amount: amount.value, type: type.value }
                : t
        );
        editId = null;
    } else {
        const newTransaction = {
            id: Date.now().toString(),
            description: description.value,
            amount: amount.value,
            type: type.value
        };
        transactions.push(newTransaction);
    }

    updateLocalStorage();
    renderTransactions();

    description.value = "";
    amount.value = "";
});

renderTransactions();