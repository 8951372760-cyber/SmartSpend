
function renderBudgets() {
    const budgets = getBudgets();
    const container = document.getElementById("budgetList");

    container.innerHTML = "";

    const month = new Date().toISOString().slice(0, 7);

    const categories = Object.keys(budgets);

    if (categories.length === 0) {
        container.innerHTML =
            '<p class="empty-state">No budgets set yet.</p>';
        return;
    }

    categories.forEach(category => {
        const limit = Number(budgets[category]);

        const spent = transactions
            .filter(t =>
                t.type === "expense" &&
                t.category === category &&
                t.date.startsWith(month)
            )
            .reduce((sum, t) => sum + t.amount, 0);

        const percentage = limit > 0
            ? Math.min((spent / limit) * 100, 100)
            : 0;

        const item = document.createElement("div");
        item.className = "budget-item";

        const info = document.createElement("div");
        info.className = "budget-info";

        const name = document.createElement("strong");
        name.textContent = category;

        const amount = document.createElement("span");
        amount.textContent =
            `${formatCurrency(spent)} / ${formatCurrency(limit)}`;

        info.append(name, amount);

        const progress = document.createElement("div");
        progress.className = "progress";

        const fill = document.createElement("div");
        fill.className = "progress-fill";
        fill.style.width = percentage + "%";

        if (percentage >= 100) {
            fill.style.background = "#f87171";
        }

        progress.appendChild(fill);

        const status = document.createElement("p");
        status.textContent = spent > limit
            ? "Budget exceeded!"
            : `${Math.round(percentage)}% used`;

        status.style.color =
            spent > limit ? "#f87171" : "#94a3b8";

        status.style.marginTop = "8px";
        status.style.fontSize = "12px";

        const remove = document.createElement("button");
        remove.textContent = "Remove budget";
        remove.className = "action-btn delete-btn";
        remove.style.marginTop = "10px";

        remove.addEventListener("click", () => {
            if (!confirm(`Remove ${category} budget?`)) return;

            const updated = getBudgets();
            delete updated[category];

            saveBudgets(updated);
            refreshApp();
        });

        item.append(info, progress, status, remove);
        container.appendChild(item);
    });
}

function setBudget(event) {
    event.preventDefault();

    const category =
        document.getElementById("budgetCategory").value;

    const amount = Number(
        document.getElementById("budgetAmount").value
    );

    if (!category || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid budget.");
        return;
    }

    const budgets = getBudgets();

    budgets[category] = amount;

    saveBudgets(budgets);

    document.getElementById("budgetForm").reset();

    refreshApp();
}
