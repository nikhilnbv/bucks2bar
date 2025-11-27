function getMonthlyIncomeExpenses() {
  const months = [
    'january', 'february', 'march', 'april', 'may', 'june',
    'july', 'august', 'september', 'october', 'november', 'december'
  ];
  const income = [];
  const expenses = [];

  months.forEach(month => {
    const incomeValue = parseFloat(document.getElementById(`income-${month}`).value) || 0;
    const expensesValue = parseFloat(document.getElementById(`expenses-${month}`).value) || 0;
    income.push(incomeValue);
    expenses.push(expensesValue);
  });

  return { income, expenses };
}

document.addEventListener('DOMContentLoaded', function () {

  // input with id "username" on change
    document.getElementById('username').addEventListener('input', function () {
        var username = document.getElementById('username').value;
        // regex to check if username contains at least one number, one uppercase letter, one special character and is at least 8 characters long
        var regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}:"<>?]).{8,}$/;
        if (regex.test(username)) {
            document.getElementById('username').style.borderColor = 'green';
        } else {
            document.getElementById('username').style.borderColor = 'red';
        }
    });

  var ctx = document.getElementById('myBarChart').getContext('2d');
  var { income, expenses } = getMonthlyIncomeExpenses();
  var myBarChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      datasets: [{
        label: 'Income',
        data: income,
        backgroundColor: 'rgba(54, 162, 235, 0.7)'
      }, {
        label: 'Expenses',
        data: expenses,
        backgroundColor: 'rgba(255, 99, 132, 0.7)'
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true }
      }
    }
  });

  // Update chart when any input changes
  const inputIds = [
    ...Array.from({length: 12}, (_, i) => `income-${[
      'january', 'february', 'march', 'april', 'may', 'june',
      'july', 'august', 'september', 'october', 'november', 'december'][i]}`),
    ...Array.from({length: 12}, (_, i) => `expenses-${[
      'january', 'february', 'march', 'april', 'may', 'june',
      'july', 'august', 'september', 'october', 'november', 'december'][i]}`)
  ];

  inputIds.forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener('input', function () {
        var { income, expenses } = getMonthlyIncomeExpenses();
        myBarChart.data.datasets[0].data = income;
        myBarChart.data.datasets[1].data = expenses;
        myBarChart.update();
      });
    }
  });
});

function downloadCanvasImage(canvasId, filename = 'chart.png') {
  const canvas = document.getElementById(canvasId);
  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  link.download = filename;
  link.click();
}

document.getElementById('download-btn').addEventListener('click', function () {
  downloadCanvasImage('myBarChart');
});