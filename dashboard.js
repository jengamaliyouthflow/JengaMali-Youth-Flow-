const expensesChart = new Chart(document.getElementById("expensesChart"), {
  type: "bar",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{
      label: "Expenses (KSh)",
      data: [500, 800, 600, 900, 700, 850],
      backgroundColor: "#00b4d8"
    }]
  },
  options: { responsive: true }
});

const savingsChart = new Chart(document.getElementById("savingsChart"), {
  type: "line",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{
      label: "Savings (KSh)",
      data: [200, 400, 500, 800, 1000, 1300],
      borderColor: "#90e0ef",
      backgroundColor: "rgba(144,224,239,0.3)",
      fill: true,
      tension: 0.3
    }]
  },
  options: { responsive: true }
});

const growthChart = new Chart(document.getElementById("growthChart"), {
  type: "doughnut",
  data: {
    labels: ["Investments", "Savings", "Spending"],
    datasets: [{
      data: [40, 35, 25],
      backgroundColor: ["#00b4d8", "#48cae4", "#90e0ef"]
    }]
  },
  options: { responsive: true }
});
