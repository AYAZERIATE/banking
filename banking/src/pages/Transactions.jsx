import { useEffect, useMemo, useState } from "react";
import "../styles/transactions.css";
import api from "../api/axios";

export default function Transactions() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = ["All", "Income", "Shopping", "Subscription", "Bills", "Food"];

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError("");
        const res = await api.get("/transactions");
        const list = res?.data?.data || res?.data || [];
        if (cancelled) return;
        setTransactions(Array.isArray(list) ? list : []);
      } catch (err) {
        if (!cancelled) setError(err?.response?.data?.message || "Failed to load transactions");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const normalized = useMemo(() => {
    return transactions.map((t, idx) => ({
      id: t.id ?? idx,
      name: t.name ?? t.description ?? "",
      category: t.category ?? "",
      date: t.date ? String(t.date).slice(0, 10).replace(/-/g, " ") : t.created_at ?? "",
      amount: Number(t.amount ?? 0),
    }));
  }, [transactions]);

  const filtered = useMemo(() => {
    const s = search.toLowerCase();
    return normalized.filter((t) => {
      const matchSearch = (t.name || "").toLowerCase().includes(s);
      const matchCategory = filter === "All" || t.category === filter;
      return matchSearch && matchCategory;
    });
  }, [normalized, search, filter]);

  const totalBalance = useMemo(() => normalized.reduce((sum, t) => sum + t.amount, 0), [normalized]);
  const moneyIn = useMemo(() => normalized.filter((t) => t.amount > 0).reduce((sum, t) => sum + t.amount, 0), [normalized]);
  const moneyOut = useMemo(() => normalized.filter((t) => t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0), [normalized]);

  return (
    <div className="tr-page">
      <div className="tr-header">
        <h1 className="tr-title">Transactions</h1>
        <p className="tr-sub">Track and manage your financial activity</p>
      </div>

      {loading ? (
        <div className="tr-stats">
          <div className="tr-stat">
            <p className="tr-stat-label">Available Balance</p>
            <h2 className="tr-stat-value">Loading...</h2>
          </div>
        </div>
      ) : error ? (
        <div className="tr-stats">
          <div className="tr-stat">
            <p className="tr-stat-label">Error</p>
            <h2 className="tr-stat-value">{error}</h2>
          </div>
        </div>
      ) : (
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
      )}

      <div className="tr-controls">
        <div className="tr-search-wrap">
          <svg className="tr-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="15" height="15" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input type="text" className="tr-search" placeholder="Search transactions..." value={search} onChange={(e) => setSearch(e.target.value)} />
          {search && (
            <button className="tr-clear" onClick={() => setSearch("")} aria-label="Clear search">✕</button>
          )}
        </div>
        <div className="tr-filters">
          {categories.map((cat) => (
            <button key={cat} className={`tr-filter-btn${filter === cat ? " active" : ""}`} onClick={() => setFilter(cat)}>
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

        {loading ? null : filtered.length === 0 ? (
          <div className="tr-empty">
            <p>No transactions found</p>
          </div>
        ) : (
          filtered.map((t) => (
            <div key={t.id} className="tr-item">
              <div className="tr-item-left">
                <div className="tr-item-avatar">{(t.name || "")[0]}</div>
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

      <p className="tr-count">{loading ? 0 : filtered.length} transaction{loading || filtered.length !== 1 ? "s" : ""}</p>
    </div>
  );
}

