import { useState } from "react";
import "../styles/transactions.css";

const TRANSACTIONS = [
  { id: 1, name: "Netflix",    category: "Subscription", date: "Jun 20", amount: -20.00    },
  { id: 2, name: "Salary",     category: "Income",       date: "Jun 18", amount: +1500.00  },
  { id: 3, name: "Amazon",     category: "Shopping",     date: "Jun 15", amount: -85.00    },
  { id: 4, name: "Spotify",    category: "Subscription", date: "Jun 12", amount: -15.00    },
  { id: 5, name: "Freelance",  category: "Income",       date: "Jun 10", amount: +2600.00  },
  { id: 6, name: "Electricity",category: "Bills",        date: "Jun 8",  amount: -120.00   },
  { id: 7, name: "Starbucks",  category: "Food",         date: "Jun 5",  amount: -6.50     },
];

export default function Transactions() {
  const [search, setSearch]   = useState("");
  const [filter, setFilter]   = useState("All");

  const categories = ["All", "Income", "Shopping", "Subscription", "Bills", "Food"];

  const filtered = TRANSACTIONS.filter((t) => {
    const matchSearch   = t.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = filter === "All" || t.category === filter;
    return matchSearch && matchCategory;
  });

  const totalBalance = TRANSACTIONS.reduce((sum, t) => sum + t.amount, 0);
  const moneyIn      = TRANSACTIONS.filter((t) => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
  const moneyOut     = TRANSACTIONS.filter((t) => t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0);

  return (
    <div className="tr-page">

      
      <div className="tr-header">
        <h1 className="tr-title">Transactions</h1>
        <p className="tr-sub">Track and manage your financial activity</p>
      </div>

      
      <div className="tr-stats">
        <div className="tr-stat">
          <p className="tr-stat-label">Available Balance</p>
          <h2 className="tr-stat-value">${totalBalance.toFixed(2)}</h2>
        </div>
        <div className="tr-stat">
          <p className="tr-stat-label">Money In</p>
          <h2 className="tr-stat-value tr-stat-value--in">↑ ${moneyIn.toFixed(2)}</h2>
        </div>
        <div className="tr-stat">
          <p className="tr-stat-label">Money Out</p>
          <h2 className="tr-stat-value tr-stat-value--out">↓ ${moneyOut.toFixed(2)}</h2>
        </div>
      </div>

      
      <div className="tr-controls">
        <div className="tr-search-wrap">
          <svg className="tr-search-icon" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.8" width="15" height="15" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            className="tr-search"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="tr-clear" onClick={() => setSearch("")} aria-label="Clear search">✕</button>
          )}
        </div>
        <div className="tr-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`tr-filter-btn${filter === cat ? " active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      
      <div className="tr-card">
        <div className="tr-list-header">
          <span>Transaction</span>
          <span>Date</span>
          <span>Amount</span>
        </div>

        {filtered.length === 0 ? (
          <div className="tr-empty">
            <p>No transactions found</p>
          </div>
        ) : (
          filtered.map((t) => (
            <div key={t.id} className="tr-item">
              <div className="tr-item-left">
                <div className="tr-item-avatar">
                  {t.name[0]}
                </div>
                <div>
                  <p className="tr-item-name">{t.name}</p>
                  <p className="tr-item-category">{t.category}</p>
                </div>
              </div>
              <span className="tr-item-date">{t.date}</span>
              <span className={`tr-item-amount ${t.amount > 0 ? "positive" : "negative"}`}>
                {t.amount > 0 ? "+" : ""}${Math.abs(t.amount).toFixed(2)}
              </span>
            </div>
          ))
        )}
      </div>

      <p className="tr-count">{filtered.length} transaction{filtered.length !== 1 ? "s" : ""}</p>

    </div>
  );
}