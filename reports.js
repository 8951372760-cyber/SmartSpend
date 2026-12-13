
function renderReports() {
    const selectedMonth =
        document.getElementById("reportMonth").value ||
        new Date().toISOString().slice(0, 7);

    const monthly = getMonthlyTransactions(selectedMonth);

    const income = monthly
        .filter(t => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);

    const expenses = monthly
        .filter(t => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = income - expenses;

    const categoryTotals = {};

    monthly
        .filter(t => t.type === "expense")
        .forEach(t => {
            categoryTotals[t.category] =
                (categoryTotals[t.category] || 0) + t.amount;
        });

    const highestCategory = Object.entries(categoryTotals)
        .sort((a, b) => b[1] - a[1])[0];

    const container = document.getElementById("reportContent");

    container.innerHTML = "";

    const card = document.createElement("div");
    card.className = "report-card";

    const heading = document.createElement("h3");
    heading.textContent = `Report for ${selectedMonth}`;

    const incomeText = document.createElement("p");
    incomeText.textContent = `Total Income: ${formatCurrency(income)}`;

    const expenseText = document.createElement("p");
    expenseText.textContent = `Total Expenses: ${formatCurrency(expenses)}`;

    const balanceText = document.createElement("p");
    balanceText.textContent = `Net Balance: ${formatCurrency(balance)}`;

    const countText = document.createElement("p");
    countText.textContent = `Number of Transactions: ${monthly.length}`;

    const categoryText = document.createElement("p");
    categoryText.textContent = highestCategory
        ? `Highest Spending Category: ${highestCategory[0]} (${formatCurrency(highestCategory[1])})`
        : "No expenses recorded for this month.";

    card.append(
        heading,
        incomeText,
        expenseText,
        balanceText,
        countText,
        categoryText
    );

    container.appendChild(card);
}
