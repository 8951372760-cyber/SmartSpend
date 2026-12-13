
function getMonthlyTransactions(month) {
    return transactions.filter(transaction =>
        transaction.date.startsWith(month)
    );
}

function updateDashboard() {
    const currentMonth = new Date().toISOString().slice(0, 7);

    const monthlyTransactions =
        getMonthlyTransactions(currentMonth);

    const income = monthlyTransactions
        .filter(t => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);

    const expenses = monthlyTransactions
        .filter(t => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = income - expenses;

    const budgets = getBudgets();

    const totalBudget = Object.values(budgets)
        .reduce((sum, value) => sum + Number(value), 0);

    document.getElementById("totalBalance").textContent =
        formatCurrency(balance);

    document.getElementById("totalIncome").textContent =
        formatCurrency(income);

    document.getElementById("totalExpenses").textContent =
        formatCurrency(expenses);

    document.getElementById("totalBudget").textContent =
        formatCurrency(totalBudget);
}
