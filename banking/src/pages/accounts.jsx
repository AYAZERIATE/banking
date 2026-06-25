import { useState } from "react";
import "../styles/accounts.css";

const ACCOUNTS = [
  {
    id: 1,
    type: "Checking Account",
    number: "**** 4589",
    balance: 4821.43,
    color: "#ffffff",
  },
  {
    id: 2,
    type: "Savings Account",
    number: "**** 7812",
    balance: 12350.00,
    color: "#ffffff",
  },
  {
    id: 3,
    type: "Business Account",
    number: "**** 9635",
    balance: 28150.75,
    color: "#ffffff",
  },
];

const RECENT = [
  { id: 1, name: "Netflix",     date: "Jun 20", amount: -20.00   },
  { id: 2, name: "Salary",      date: "Jun 18", amount: +1500.00 },
  { id: 3, name: "Amazon",      date: "Jun 15", amount: -85.00   },
  { id: 4, name: "Freelance",   date: "Jun 10", amount: +600.00  },
];

export default function Accounts() {
  const [selectedAccount, setSelectedAccount] = useState(ACCOUNTS[0]);
  const [showAddMoney, setShowAddMoney]       = useState(false);
  const [showExchange, setShowExchange]       = useState(false);
  const [addAmount, setAddAmount]             = useState("");
  const [exchangeAmount, setExchangeAmount]   = useState("");
  const [successMsg, setSuccessMsg]           = useState("");

  const handleAddMoney = () => {
    if (!addAmount || isNaN(addAmount)) return;
    setSuccessMsg(`$${parseFloat(addAmount).toFixed(2)} added to ${selectedAccount.type}`);
    setAddAmount("");
    setShowAddMoney(false);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleExchange = () => {
    if (!exchangeAmount || isNaN(exchangeAmount)) return;
    setSuccessMsg(`$${parseFloat(exchangeAmount).toFixed(2)} exchange initiated`);
    setExchangeAmount("");
    setShowExchange(false);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const totalBalance = ACCOUNTS.reduce((sum, a) => sum + a.balance, 0);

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

      <div className="ac-total">
        <p className="ac-total-label">Total Balance</p>
        <h2 className="ac-total-value">${totalBalance.toLocaleString("en-US", { minimumFractionDigits: 2 })}</h2>
        <p className="ac-total-sub">{ACCOUNTS.length} accounts</p>
      </div>

      <div className="ac-body">

        <div className="ac-left">
          <p className="ac-section-label">Your Accounts</p>
          <div className="ac-cards">
            {ACCOUNTS.map((account) => (
              <div
                key={account.id}
                className={`ac-card${selectedAccount.id === account.id ? " active" : ""}`}
                onClick={() => setSelectedAccount(account)}
              >
                <div className="ac-card-top">
                  <div className="ac-card-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="1.8" width="16" height="16" aria-hidden="true">
                      <rect x="2" y="5" width="20" height="14" rx="2"/>
                      <line x1="2" y1="10" x2="22" y2="10"/>
                    </svg>
                  </div>
                  <span className="ac-card-type">{account.type}</span>
                </div>
                <p className="ac-card-number">{account.number}</p>
                <p className="ac-card-balance">
                  ${account.balance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="ac-right">
          <p className="ac-section-label">Account Details</p>
          <div className="ac-detail-card">

            <div className="ac-detail-header">
              <div>
                <p className="ac-detail-type">{selectedAccount.type}</p>
                <p className="ac-detail-number">{selectedAccount.number}</p>
              </div>
              <div className="ac-detail-badge">Active</div>
            </div>

            <div className="ac-detail-balance">
              <p className="ac-detail-balance-label">Current Balance</p>
              <h2 className="ac-detail-balance-value">
                ${selectedAccount.balance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </h2>
            </div>

            <div className="ac-actions">
              <button
                className="ac-btn ac-btn--primary"
                onClick={() => { setShowAddMoney(true); setShowExchange(false); }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.8" width="15" height="15" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="16"/>
                  <line x1="8" y1="12" x2="16" y2="12"/>
                </svg>
                Add Money
              </button>
              <button
                className="ac-btn ac-btn--ghost"
                onClick={() => { setShowExchange(true); setShowAddMoney(false); }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.8" width="15" height="15" aria-hidden="true">
                  <path d="M7 16V4m0 0L3 8m4-4 4 4M17 8v12m0 0 4-4m-4 4-4-4"/>
                </svg>
                Exchange
              </button>
            </div>

            {showAddMoney && (
              <div className="ac-form">
                <p className="ac-form-title">Add Money</p>
                <div className="ac-input-wrap">
                  <span className="ac-input-prefix">$</span>
                  <input
                    type="number"
                    className="ac-input"
                    placeholder="0.00"
                    value={addAmount}
                    onChange={(e) => setAddAmount(e.target.value)}
                    autoFocus
                  />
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
                  <input
                    type="number"
                    className="ac-input"
                    placeholder="0.00"
                    value={exchangeAmount}
                    onChange={(e) => setExchangeAmount(e.target.value)}
                    autoFocus
                  />
                </div>
                <div className="ac-form-actions">
                  <button className="ac-btn ac-btn--primary" onClick={handleExchange}>Confirm</button>
                  <button className="ac-btn ac-btn--ghost" onClick={() => setShowExchange(false)}>Cancel</button>
                </div>
              </div>
            )}

            
            <div className="ac-recent">
              <p className="ac-section-label" style={{ marginBottom: 12 }}>Recent Activity</p>
              {RECENT.map((t) => (
                <div key={t.id} className="ac-recent-item">
                  <div className="ac-recent-left">
                    <div className="ac-recent-avatar">{t.name[0]}</div>
                    <div>
                      <p className="ac-recent-name">{t.name}</p>
                      <p className="ac-recent-date">{t.date}</p>
                    </div>
                  </div>
                  <span className={`ac-recent-amount ${t.amount > 0 ? "positive" : "negative"}`}>
                    {t.amount > 0 ? "+" : ""}${Math.abs(t.amount).toFixed(2)}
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
    
   
