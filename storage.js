
const STORAGE_KEYS = {
    transactions: "smartSpend_transactions",
    budgets: "smartSpend_budgets"
};

function getTransactions() {
    try {
        return JSON.parse(
            localStorage.getItem(STORAGE_KEYS.transactions) || "[]"
        );
    } catch {
        return [];
    }
}

function saveTransactions(transactions) {
    localStorage.setItem(
        STORAGE_KEYS.transactions,
        JSON.stringify(transactions)
    );
}

function getBudgets() {
    try {
        return JSON.parse(
            localStorage.getItem(STORAGE_KEYS.budgets) || "{}"
        );
    } catch {
        return {};
    }
}

function saveBudgets(budgets) {
    localStorage.setItem(
        STORAGE_KEYS.budgets,
        JSON.stringify(budgets)
    );
}

function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(Number(amount) || 0);
}
