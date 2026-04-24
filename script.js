document.getElementById('taxForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const income = parseFloat(document.getElementById('income').value);
  const status = document.getElementById('status').value;
  try {
    const tax = calculateTax(income, status);
    const net = income - tax;
    const effectiveRate = income > 0 ? ((tax / income) * 100).toFixed(2) : 0;
    document.getElementById('result').innerHTML =
      'Tax: $' + tax.toFixed(2) + '<br>' +
      'Net Income: $' + net.toFixed(2) + '<br>' +
      'Effective Rate: ' + effectiveRate + '%';
  } catch (err) {
    document.getElementById('result').textContent = 'Error: ' + err.message;
  }
});
