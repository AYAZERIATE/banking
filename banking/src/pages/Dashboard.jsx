import { useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";
import "../styles/dashboard.css";

const BALANCE_DATA = [
  { month: "Jan", balance: 8200  },
  { month: "Feb", balance: 9400  },
  { month: "Mar", balance: 8800  },
  { month: "Apr", balance: 11200 },
  { month: "May", balance: 10500 },
  { month: "Jun", balance: 13800 },
  { month: "Jul", balance: 12400 },
];

const TRANSACTIONS = [
  { id: 1, name: "Salary",      category: "Income",       date: "Jun 18", amount: +3500.00 },
  { id: 2, name: "Netflix",     category: "Subscription", date: "Jun 20", amount: -20.00   },
  { id: 3, name: "Amazon",      category: "Shopping",     date: "Jun 21", amount: -85.00   },
  { id: 4, name: "Freelance",   category: "Income",       date: "Jun 22", amount: +600.00  },
  { id: 5, name: "Electricity", category: "Bills",        date: "Jun 23", amount: -120.00  },
];

const QUICK_ACTIONS = [
  {
    label: "Send Money",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <line x1="22" y1="2" x2="11" y2="13"/>
        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
      </svg>
    ),
  },
  {
    label: "Add Money",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="16"/>
        <line x1="8" y1="12" x2="16" y2="12"/>
      </svg>
    ),
  },
  {
    label: "Pay Bills",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <rect x="2" y="5" width="20" height="14" rx="2"/>
        <line x1="2" y1="10" x2="22" y2="10"/>
      </svg>
    ),
  },
  {
    label: "Exchange",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <path d="M7 16V4m0 0L3 8m4-4 4 4M17 8v12m0 0 4-4m-4 4-4-4"/>
      </svg>
    ),
  },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="db-tooltip">
        <p className="db-tooltip-label">{label}</p>
        <p className="db-tooltip-value">${payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const [activeAction, setActiveAction] = useState(null);

  const totalBalance = 13874.50;
  const totalIncome  = 4100.00;
  const totalExpense = 1946.53;
  const savingsRate  = Math.round(((totalIncome - totalExpense) / totalIncome) * 100);

  return (
    <div className="db-page">

      {/* Header */}
      <div className="db-header">
        <div>
          <h1 className="db-title">Dashboard</h1>
          <p className="db-sub">Welcome back, Aya — here's your financial overview</p>
        </div>
        <div className="db-date">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </div>
      </div>

      <div className="db-stats">
        <div className="db-stat">
          <div className="db-stat-top">
            <p className="db-stat-label">Total Balance</p>
            <div className="db-stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16">
                <rect x="2" y="5" width="20" height="14" rx="2"/>
                <line x1="2" y1="10" x2="22" y2="10"/>
              </svg>
            </div>
          </div>
          <h2 className="db-stat-value">${totalBalance.toLocaleString("en-US", { minimumFractionDigits: 2 })}</h2>
          <p className="db-stat-change db-stat-change--up">↑ 12.5% from last month</p>
        </div>

        <div className="db-stat">
          <div className="db-stat-top">
            <p className="db-stat-label">Monthly Income</p>
            <div className="db-stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                <polyline points="17 6 23 6 23 12"/>
              </svg>
            </div>
          </div>
          <h2 className="db-stat-value">${totalIncome.toLocaleString("en-US", { minimumFractionDigits: 2 })}</h2>
          <p className="db-stat-change db-stat-change--up">↑ 8.2% from last month</p>
        </div>

        <div className="db-stat">
          <div className="db-stat-top">
            <p className="db-stat-label">Monthly Expenses</p>
            <div className="db-stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16">
                <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
                <polyline points="17 18 23 18 23 12"/>
              </svg>
            </div>
          </div>
          <h2 className="db-stat-value">${totalExpense.toLocaleString("en-US", { minimumFractionDigits: 2 })}</h2>
          <p className="db-stat-change db-stat-change--down">↑ 3.1% from last month</p>
        </div>

        <div className="db-stat">
          <div className="db-stat-top">
            <p className="db-stat-label">Savings Rate</p>
            <div className="db-stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
          </div>
          <h2 className="db-stat-value">{savingsRate}%</h2>
          <p className="db-stat-change db-stat-change--up">↑ 2.4% from last month</p>
        </div>
      </div>

      <div className="db-body">

        <div className="db-chart-card">
          <div className="db-card-header">
            <p className="db-card-title">Balance Overview</p>
            <p className="db-card-sub">Last 7 months</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={BALANCE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="rgba(255,255,255,0.15)" stopOpacity={1}/>
                  <stop offset="95%" stopColor="rgba(255,255,255,0)"    stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="balance"
                stroke="rgba(255,255,255,0.6)"
                strokeWidth={2}
                fill="url(#balanceGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="db-actions-card">
          <div className="db-card-header">
            <p className="db-card-title">Quick Actions</p>
          </div>
          <div className="db-actions-grid">
            {QUICK_ACTIONS.map((action) => (
              <button
                key={action.label}
                className={`db-action-btn${activeAction === action.label ? " active" : ""}`}
                onClick={() => setActiveAction(action.label === activeAction ? null : action.label)}
              >
                <span className="db-action-icon">{action.icon}</span>
                <span className="db-action-label">{action.label}</span>
              </button>
            ))}
          </div>
          {activeAction && (
            <p className="db-action-feedback">
              {activeAction} selected — feature coming soon.
            </p>
          )}
        </div>

      </div>

      <div className="db-transactions-card">
        <div className="db-card-header">
          <p className="db-card-title">Recent Transactions</p>
          <a href="/transactions" className="db-card-link">View all →</a>
        </div>
        <div className="db-tx-list-header">
          <span>Transaction</span>
          <span>Date</span>
          <span>Amount</span>
        </div>
        {TRANSACTIONS.map((t) => (
          <div key={t.id} className="db-tx-item">
            <div className="db-tx-left">
              <div className="db-tx-avatar">{t.name[0]}</div>
              <div>
                <p className="db-tx-name">{t.name}</p>
                <p className="db-tx-category">{t.category}</p>
              </div>
            </div>
            <span className="db-tx-date">{t.date}</span>
            <span className={`db-tx-amount ${t.amount > 0 ? "positive" : "negative"}`}>
              {t.amount > 0 ? "+" : ""}${Math.abs(t.amount).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}
