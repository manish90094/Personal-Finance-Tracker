import React, { useState } from "react";

export default function TransactionForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !amount) return;
    onAdd({
      title: title.trim(),
      amount: parseFloat(amount),
      type,
    });
    setTitle("");
    setAmount("");
    setType("income");
  }

  return (
    <form className="txn-form" onSubmit={handleSubmit}>
      <input
        placeholder="Transaction name"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <button type="submit">Add</button>
    </form>
  );
}
