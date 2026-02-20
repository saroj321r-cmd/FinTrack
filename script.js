let transactions = [];
  let chart;

  function openSignup() {
    document.getElementById("signupModal").classList.remove("hidden");
  }

  function createAccount() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "" || pass === "") {
      alert("Please fill all fields");
      return;
    }

    document.getElementById("signupModal").classList.add("hidden");
    document.getElementById("landing").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
  }

  function addTransaction() {
    let desc = document.getElementById("desc").value;
    let amount = parseFloat(document.getElementById("amount").value);
    let type = document.getElementById("type").value;

    if (desc === "" || isNaN(amount)) {
      alert("Enter valid details");
      return;
    }

    transactions.push({ description: desc, amount: amount, type: type });

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";

    updateUI();
  }

  function updateUI() {
    let income = 0;
    let expense = 0;

    for (let i = 0; i < transactions.length; i++) {
      if (transactions[i].type === "income") {
        income += transactions[i].amount;
      } else {
        expense += transactions[i].amount;
      }
    }

    document.getElementById("income").innerText = income;
    document.getElementById("expense").innerText = expense;
    document.getElementById("balance").innerText = income - expense;

    updateChart();
  }

  function updateChart() {
    if (chart) {
      chart.destroy();
    }

    chart = new Chart(document.getElementById("chart"), {
      type: "pie",
      data: {
        labels: transactions.map(t => t.description),
        datasets: [{
          data: transactions.map(t => t.amount),
          backgroundColor: transactions.map(t =>
            t.type === "income" ? "green" : "red"
          )
        }]
      }
    });
  }