const balance = document.getElementById("balance");
const money_plus = document.getElementById("money-plus");
const money_minus = document.getElementById("money-minus");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction(e) {
  e.preventDefault();

  if (text.value.trim() === '' || amount.value.trim() === '') {
    alert("Please add a text and amount");
    return;
  }

  const transaction = {
    id: Date.now(),
    text: text.value,
    amount: +amount.value
  };

  transactions.push(transaction);
  updateLocalStorage();
  renderTransactions();
  text.value = '';
  amount.value = '';
}

function removeTransaction(id) {
  transactions = transactions.filter(tx => tx.id !== id);
  updateLocalStorage();
  renderTransactions();
}

function updateLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function renderTransactions() {
  list.innerHTML = "";

  transactions.forEach(tx => {
    const sign = tx.amount < 0 ? '-' : '+';
    const item = document.createElement("li");
    item.classList.add(tx.amount < 0 ? "minus" : "plus");

    item.innerHTML = `
      ${tx.text} <span>${sign}₹${Math.abs(tx.amount)}</span>
      <button class="delete-btn" onclick="removeTransaction(${tx.id})">x</button>
    `;
    list.appendChild(item);
  });

  updateValues();
}

function updateValues() {
  const amounts = transactions.map(tx => tx.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);
  const expense = (
    amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) * -1
  ).toFixed(2);

  balance.innerText = `₹${total}`;
  money_plus.innerText = `+₹${income}`;
  money_minus.innerText = `-₹${expense}`;
}

// INIT
form.addEventListener("submit", addTransaction);
renderTransactions();
