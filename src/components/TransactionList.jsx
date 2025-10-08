import React from "react";

export default function TransactionList({ transactions, onDelete }) {
  return (
    <div className="txn-list">
      <h3>Transaction History</h3>
      {transactions.length === 0 ? (
        <p className="empty">No transactions</p>
      ) : (
        <ul>
          {transactions.map(txn => (
            <li key={txn.id} className={txn.type}>
              <span>{txn.title}</span>
              <span>₹{txn.amount}</span>
              <button onClick={() => onDelete(txn.id)}>✕</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
