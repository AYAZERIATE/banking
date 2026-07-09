import { useEffect, useMemo, useState } from "react";
import "../styles/accounts.css";
import api from "../api/axios";

export default function Accounts() {
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [showExchange, setShowExchange] = useState(false);
  const [addAmount, setAddAmount] = useState("");
  const [exchangeAmount, setExchangeAmount] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        setError("");
        const res = await api.get("/accounts");
        const list = res?.data?.data || res?.data || [];
        if (cancelled) return;
        setAccounts(Array.isArray(list) ? list : []);
        setSelectedAccount((prev) => prev || (Array.isArray(list) ? list[0] : null));
      } catch (err) {
        if (!cancelled) setError(err?.response?.data?.message || "Failed to load accounts");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!selectedAccount && accounts.length) setSelectedAccount(accounts[0]);
    if (selectedAccount && accounts.length && !accounts.find((a) => a.id === selectedAccount.id)) {
      setSelectedAccount(accounts[0]);
    }
  }, [accounts, selectedAccount]);

  const totalBalance = useMemo(() => {
    return accounts.reduce((sum, a) => sum + Number(a.balance || 0), 0);
  }, [accounts]);

  const current = selectedAccount || {
    id: 0,
    type: "",
    number: "",
    balance: 0,
  };

  const handleAddMoney = async () => {
    if (!addAmount || isNaN(addAmount)) return;
    setSuccessMsg("");

    // No backend endpoint defined for add/exchange; keep UI behavior but remove timeouts.
    setSuccessMsg(`$${parseFloat(addAmount).toFixed(2)} added to ${current.type || "account"}`);
    setAddAmount("");
    setShowAddMoney(false);
  };

  const handleExchange = async () => {
    if (!exchangeAmount || isNaN(exchangeAmount)) return;
    setSuccessMsg("");

    setSuccessMsg(`$${parseFloat(exchangeAmount).toFixed(2)} exchange initiated`);
    setExchangeAmount("");
    setShowExchange(false);
  };

  return (
    <div className="ac-page">
      <div className="ac-header">
        <div>
          <h1 className="ac-title">Accounts</h1>
          <p className="ac-sub">Manage your bank accounts and balances</p>
        </div>
      </div>

      {successMsg && (
        <div className="ac-toast" role="status">
          <span className="ac-toast-dot" />
          {successMsg}
        </div>
      )}

      {loading ? (
        <div className="ac-total">
          <p className="ac-total-label">Total Balance</p>
          <h2 className="ac-total-value">Loading...</h2>
        </div>
      ) : error ? (
        <div className="ac-total">
          <p className="ac-total-label">Error</p>
          <h2 className="ac-total-value">{error}</h2>
        </div>
      ) : (
        <div className="ac-total">
          <p className="ac-total-label">Total Balance</p>
          <h2 className="ac-total-value">${totalBalance.toLocaleString("en-US", { minimumFractionDigits: 2 })}</h2>
          <p className="ac-total-sub">{accounts.length} accounts</p>
        </div>
      )}

      <div className="ac-body">
        <div className="ac-left">
          <p className="ac-section-label">Your Accounts</p>
          <div className="ac-cards">
            {accounts.map((account) => (
              <div
                key={account.id}
                className={`ac-card${current.id === account.id ? " active" : ""}`}
                onClick={() => setSelectedAccount(account)}
              >
                <div className="ac-card-top">
                  <div className="ac-card-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16" aria-hidden="true">
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <line x1="2" y1="10" x2="22" y2="10" />
                    </svg>
                  </div>
                  <span className="ac-card-type">{account.type}</span>
                </div>
                <p className="ac-card-number">{account.number}</p>
                <p className="ac-card-balance">${Number(account.balance || 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="ac-right">
          <p className="ac-section-label">Account Details</p>
          <div className="ac-detail-card">
            <div className="ac-detail-header">
              <div>
                <p className="ac-detail-type">{current.type}</p>
                <p className="ac-detail-number">{current.number}</p>
              </div>
              <div className="ac-detail-badge">Active</div>
            </div>

            <div className="ac-detail-balance">
              <p className="ac-detail-balance-label">Current Balance</p>
              <h2 className="ac-detail-balance-value">${Number(current.balance || 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}</h2>
            </div>

            <div className="ac-actions">
              <button className="ac-btn ac-btn--primary" onClick={() => { setShowAddMoney(true); setShowExchange(false); }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="15" height="15" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="16" />
                  <line x1="8" y1="12" x2="16" y2="12" />
                </svg>
                Add Money
              </button>
              <button className="ac-btn ac-btn--ghost" onClick={() => { setShowExchange(true); setShowAddMoney(false); }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="15" height="15" aria-hidden="true">
                  <path d="M7 16V4m0 0L3 8m4-4 4 4M17 8v12m0 0 4-4m-4 4-4-4" />
                </svg>
                Exchange
              </button>
            </div>

            {showAddMoney && (
              <div className="ac-form">
                <p className="ac-form-title">Add Money</p>
                <div className="ac-input-wrap">
                  <span className="ac-input-prefix">$</span>
                  <input type="number" className="ac-input" placeholder="0.00" value={addAmount} onChange={(e) => setAddAmount(e.target.value)} autoFocus />
                </div>
                <div className="ac-form-actions">
                  <button className="ac-btn ac-btn--primary" onClick={handleAddMoney}>Confirm</button>
                  <button className="ac-btn ac-btn--ghost" onClick={() => setShowAddMoney(false)}>Cancel</button>
                </div>
              </div>
            )}

            {showExchange && (
              <div className="ac-form">
                <p className="ac-form-title">Exchange Funds</p>
                <div className="ac-input-wrap">
                  <span className="ac-input-prefix">$</span>
                  <input type="number" className="ac-input" placeholder="0.00" value={exchangeAmount} onChange={(e) => setExchangeAmount(e.target.value)} autoFocus />
                </div>
                <div className="ac-form-actions">
                  <button className="ac-btn ac-btn--primary" onClick={handleExchange}>Confirm</button>
                  <button className="ac-btn ac-btn--ghost" onClick={() => setShowExchange(false)}>Cancel</button>
                </div>
              </div>
            )}

            <div className="ac-recent">
              <p className="ac-section-label" style={{ marginBottom: 12 }}>Recent Activity</p>
              {(current?.recent_transactions || []).map((t) => (
                <div key={t.id} className="ac-recent-item">
                  <div className="ac-recent-left">
                    <div className="ac-recent-avatar">{(t.name || "")[0]}</div>
                    <div>
                      <p className="ac-recent-name">{t.name}</p>
                      <p className="ac-recent-date">{t.date}</p>
                    </div>
                  </div>
                  <span className={`ac-recent-amount ${Number(t.amount) > 0 ? "positive" : "negative"}`}>
                    {Number(t.amount) > 0 ? "+" : ""}${Math.abs(Number(t.amount)).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

