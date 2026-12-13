
let transactions = getTransactions();

function renderTransactions() {
    const list = document.getElementById("transactionList");

    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const type = document.getElementById("filterType").value;
    const category = document.getElementById("filterCategory").value;

    list.innerHTML = "";

    const filtered = transactions.filter(transaction => {
        const matchesSearch =
            transaction.description.toLowerCase().includes(search);

        const matchesType =
            type === "all" || transaction.type === type;

        const matchesCategory =
            category === "all" || transaction.category === category;

        return matchesSearch && matchesType && matchesCategory;
    });

    if (filtered.length === 0) {
        list.innerHTML = `
            <tr>
                <td colspan="6" class="empty-state">
                    No transactions found.
                </td>
            </tr>
        `;
        return;
    }

    filtered.sort((a, b) => b.date.localeCompare(a.date));

    filtered.forEach(transaction => {
        const row = document.createElement("tr");

        const description = document.createElement("td");
        description.textContent = transaction.description;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = transaction.category;

        const dateCell = document.createElement("td");
        dateCell.textContent = transaction.date;

        const typeCell = document.createElement("td");
        typeCell.textContent = transaction.type;
        typeCell.className = transaction.type === "income"
            ? "income-text"
            : "expense-text";

        const amountCell = document.createElement("td");
        amountCell.textContent =
            (transaction.type === "income" ? "+ " : "- ") +
            formatCurrency(transaction.amount);

        amountCell.className = typeCell.className;

        const actions = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "action-btn";
        editButton.addEventListener("click", () => {
            editTransaction(transaction.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "action-btn delete-btn";
        deleteButton.addEventListener("click", () => {
            deleteTransaction(transaction.id);
        });

        actions.append(editButton, deleteButton);
        row.append(
            description,
            categoryCell,
            dateCell,
            typeCell,
            amountCell,
            actions
        );

        list.appendChild(row);
    });
}

function addOrUpdateTransaction(event) {
    event.preventDefault();

    const id = document.getElementById("editId").value;
    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;
    const type = document.getElementById("type").value;

    if (!description || !Number.isFinite(amount) || amount <= 0 ||
        !category || !date || !type) {
        alert("Please enter valid transaction details.");
        return;
    }

    if (date > new Date().toISOString().slice(0, 10)) {
        alert("Transaction date cannot be in the future.");
        return;
    }

    if (id) {
        const index = transactions.findIndex(
            transaction => transaction.id === id
        );

        if (index !== -1) {
            transactions[index] = {
                id,
                description,
                amount,
                category,
                date,
                type
            };
        }
    } else {
        transactions.push({
            id: crypto.randomUUID(),
            description,
            amount,
            category,
            date,
            type
        });
    }

    saveTransactions(transactions);
    document.getElementById("transactionForm").reset();
    document.getElementById("editId").value = "";

    closeTransactionModal();
    refreshApp();
}

function editTransaction(id) {
    const transaction = transactions.find(item => item.id === id);

    if (!transaction) return;

    document.getElementById("editId").value = transaction.id;
    document.getElementById("description").value = transaction.description;
    document.getElementById("amount").value = transaction.amount;
    document.getElementById("category").value = transaction.category;
    document.getElementById("date").value = transaction.date;
    document.getElementById("type").value = transaction.type;

    document.getElementById("modalTitle").textContent =
        "Edit Transaction";

    openTransactionModal();
}

function deleteTransaction(id) {
    if (!confirm("Are you sure you want to delete this transaction?")) {
        return;
    }

    transactions = transactions.filter(item => item.id !== id);

    saveTransactions(transactions);
    refreshApp();
}

function openTransactionModal() {
    document.getElementById("transactionModal").classList.add("show");
}

function closeTransactionModal() {
    document.getElementById("transactionModal").classList.remove("show");
    document.getElementById("transactionForm").reset();
    document.getElementById("editId").value = "";
    document.getElementById("modalTitle").textContent =
        "Add Transaction";
}
