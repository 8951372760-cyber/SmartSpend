
function refreshApp() {
    updateDashboard();
    renderTransactions();
    renderBudgets();
    updateCharts();
    renderReports();
}

document.addEventListener("DOMContentLoaded", () => {

    const today = new Date().toISOString().slice(0, 10);
    const month = today.slice(0, 7);

    document.getElementById("date").value = today;
    document.getElementById("date").max = today;

    document.getElementById("reportMonth").value = month;
    document.getElementById("reportMonth").max = month;

    document.getElementById("addExpenseBtn")
        .addEventListener("click", () => {
            document.getElementById("transactionForm").reset();
            document.getElementById("date").value = today;
            document.getElementById("editId").value = "";

            document.getElementById("modalTitle").textContent =
                "Add Transaction";

            openTransactionModal();
        });

    document.getElementById("closeModal")
        .addEventListener("click", closeTransactionModal);

    document.getElementById("transactionForm")
        .addEventListener("submit", addOrUpdateTransaction);

    document.getElementById("budgetForm")
        .addEventListener("submit", setBudget);

    document.getElementById("searchInput")
        .addEventListener("input", renderTransactions);

    document.getElementById("filterType")
        .addEventListener("change", renderTransactions);

    document.getElementById("filterCategory")
        .addEventListener("change", renderTransactions);

    document.getElementById("reportMonth")
        .addEventListener("change", renderReports);

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".nav-link")
                .forEach(item => item.classList.remove("active"));

            link.classList.add("active");
        });
    });

    refreshApp();
});
