
let expenseChart = null;
let categoryChart = null;

Chart.defaults.color = "#94a3b8";
Chart.defaults.font.family = "Inter";

function updateCharts() {
    const monthlyLabels = [];

    for (let i = 5; i >= 0; i--) {
        const date = new Date();
        date.setDate(1);
        date.setMonth(date.getMonth() - i);

        monthlyLabels.push(
            date.toISOString().slice(0, 7)
        );
    }

    const monthlyIncome = monthlyLabels.map(month => {
        return transactions
            .filter(t =>
                t.type === "income" &&
                t.date.startsWith(month)
            )
            .reduce((sum, t) => sum + t.amount, 0);
    });

    const monthlyExpenses = monthlyLabels.map(month => {
        return transactions
            .filter(t =>
                t.type === "expense" &&
                t.date.startsWith(month)
            )
            .reduce((sum, t) => sum + t.amount, 0);
    });

    const categoryTotals = {};
    const currentMonth = new Date()
        .toISOString().slice(0, 7);

    transactions
        .filter(t =>
            t.type === "expense" &&
            t.date.startsWith(currentMonth)
        )
        .forEach(t => {
            categoryTotals[t.category] =
                (categoryTotals[t.category] || 0) + t.amount;
        });

    if (expenseChart) expenseChart.destroy();
    if (categoryChart) categoryChart.destroy();

    expenseChart = new Chart(
        document.getElementById("expenseChart"),
        {
            type: "bar",
            data: {
                labels: monthlyLabels,
                datasets: [
                    {
                        label: "Income",
                        data: monthlyIncome,
                        backgroundColor: "#22c55e",
                        borderRadius: 7
                    },
                    {
                        label: "Expenses",
                        data: monthlyExpenses,
                        backgroundColor: "#8b5cf6",
                        borderRadius: 7
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: "top"
                    }
                },
                scales: {
                    x: {
                        grid: { display: false }
                    },
                    y: {
                        beginAtZero: true
                    }
                }
            }
        }
    );

    categoryChart = new Chart(
        document.getElementById("categoryChart"),
        {
            type: "doughnut",
            data: {
                labels: Object.keys(categoryTotals),
                datasets: [{
                    data: Object.values(categoryTotals),
                    backgroundColor: [
                        "#8b5cf6",
                        "#22c55e",
                        "#38bdf8",
                        "#f59e0b",
                        "#f87171",
                        "#ec4899",
                        "#14b8a6",
                        "#a78bfa"
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: "bottom"
                    }
                }
            }
        }
    );
}
