import React, { useState, useEffect } from "react";
import TransactionForm from "./components/TransactionForm.jsx";
import TransactionList from "./components/TransactionList.jsx";

const STORAGE_KEY = "ft_transactions_v1";

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  function addTransaction(txn) {
    setTransactions(prev => [{ ...txn, id: Date.now() }, ...prev]);
  }

  function deleteTransaction(id) {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="app">
      <header>
        <h1>Personal Finance Tracker</h1>
        <p>Track income & expenses, see balance instantly</p>
      </header>

      <main>
        <div className="summary">
          <div className="box income">Income: ₹{income}</div>
          <div className="box expense">Expense: ₹{expense}</div>
          <div className="box balance">Balance: ₹{balance}</div>
        </div>

        <TransactionForm onAdd={addTransaction} />
        <TransactionList transactions={transactions} onDelete={deleteTransaction} />
      </main>

      <footer>Built with React + Vite</footer>
    </div>
  );
}
