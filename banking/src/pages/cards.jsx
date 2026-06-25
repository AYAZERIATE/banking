import { useState } from "react";
import "../styles/cards.css";

const CARDS = [
  {
    id: 1,
    type: "Visa",
    holder: "Aya Zeriate",
    number: "**** **** **** 4589",
    expiry: "12/29",
    status: "Active",
    limit: 5000,
    spent: 1243.50,
  },
  {
    id: 2,
    type: "MasterCard",
    holder: "Aya Zeriate",
    number: "**** **** **** 7812",
    expiry: "08/28",
    status: "Frozen",
    limit: 3000,
    spent: 890.00,
  },
  {
    id: 3,
    type: "Visa",
    holder: "Aya Zeriate",
    number: "**** **** **** 9635",
    expiry: "03/27",
    status: "Active",
    limit: 8000,
    spent: 4120.75,
  },
];

export default function Cards() {
  const [selectedCard, setSelectedCard] = useState(CARDS[0]);
  const [showNumber, setShowNumber]     = useState(false);
  const [toast, setToast]               = useState("");

  const handleFreeze = () => {
    const action = selectedCard.status === "Active" ? "Frozen" : "Active";
    setToast(`Card ${action === "Frozen" ? "frozen" : "unfrozen"} successfully`);
    setTimeout(() => setToast(""), 3000);
  };

  const spentPercent = Math.round((selectedCard.spent / selectedCard.limit) * 100);

  return (
    <div className="cd-page">

      <div className="cd-header">
        <h1 className="cd-title">Cards</h1>
        <p className="cd-sub">Manage your debit and credit cards</p>
      </div>

      {toast && (
        <div className="cd-toast" role="status">
          <span className="cd-toast-dot" />
          {toast}
        </div>
      )}

      <div className="cd-body">

        <div className="cd-left">
          <p className="cd-section-label">Your Cards</p>
          <div className="cd-list">
            {CARDS.map((card) => (
              <div
                key={card.id}
                className={`cd-card${selectedCard.id === card.id ? " active" : ""}${card.status === "Frozen" ? " frozen" : ""}`}
                onClick={() => { setSelectedCard(card); setShowNumber(false); }}
              >
                <div className="cd-card-top">
                  <span className="cd-card-type">{card.type}</span>
                  <span className={`cd-card-status ${card.status === "Active" ? "status--active" : "status--frozen"}`}>
                    {card.status}
                  </span>
                </div>
                <p className="cd-card-number">{card.number}</p>
                <div className="cd-card-bottom">
                  <div>
                    <p className="cd-card-meta-label">Card Holder</p>
                    <p className="cd-card-meta">{card.holder}</p>
                  </div>
                  <div>
                    <p className="cd-card-meta-label">Expires</p>
                    <p className="cd-card-meta">{card.expiry}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cd-right">
          <p className="cd-section-label">Card Details</p>

          <div className="cd-detail">

            <div className={`cd-visual${selectedCard.status === "Frozen" ? " cd-visual--frozen" : ""}`}>
              <div className="cd-visual-top">
                <div className="cd-chip">
                  <svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden="true">
                    <rect x="2" y="8" width="28" height="16" rx="3" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
                    <line x1="11" y1="8" x2="11" y2="24" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
                    <line x1="21" y1="8" x2="21" y2="24" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
                    <line x1="2" y1="16" x2="30" y2="16" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
                  </svg>
                </div>
                <span className="cd-visual-type">{selectedCard.type}</span>
              </div>
              <p className="cd-visual-number">
                {showNumber ? "1234 5678 9012 4589" : selectedCard.number}
              </p>
              <div className="cd-visual-bottom">
                <div>
                  <p className="cd-visual-label">Card Holder</p>
                  <p className="cd-visual-value">{selectedCard.holder}</p>
                </div>
                <div>
                  <p className="cd-visual-label">Expires</p>
                  <p className="cd-visual-value">{selectedCard.expiry}</p>
                </div>
                {selectedCard.status === "Frozen" && (
                  <div className="cd-frozen-overlay">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="1.5" width="28" height="28" aria-hidden="true">
                      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07"/>
                    </svg>
                    Frozen
                  </div>
                )}
              </div>
            </div>

            <div className="cd-actions">
              <button
                className="cd-btn cd-btn--ghost"
                onClick={() => setShowNumber((v) => !v)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.8" width="14" height="14" aria-hidden="true">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
                {showNumber ? "Hide" : "Show"} Number
              </button>
              <button
                className={`cd-btn ${selectedCard.status === "Active" ? "cd-btn--freeze" : "cd-btn--primary"}`}
                onClick={handleFreeze}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.8" width="14" height="14" aria-hidden="true">
                  <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07"/>
                </svg>
                {selectedCard.status === "Active" ? "Freeze Card" : "Unfreeze Card"}
              </button>
            </div>

            <div className="cd-limit">
              <div className="cd-limit-header">
                <p className="cd-limit-label">Monthly Spending</p>
                <p className="cd-limit-value">
                  ${selectedCard.spent.toLocaleString()} <span>/ ${selectedCard.limit.toLocaleString()}</span>
                </p>
              </div>
              <div className="cd-progress-track">
                <div
                  className={`cd-progress-fill${spentPercent > 80 ? " cd-progress-fill--danger" : ""}`}
                  style={{ width: `${spentPercent}%` }}
                />
              </div>
              <p className="cd-limit-percent">{spentPercent}% of limit used</p>
            </div>

            
            <div className="cd-info-grid">
              <div className="cd-info-item">
                <p className="cd-info-label">Card Type</p>
                <p className="cd-info-value">{selectedCard.type}</p>
              </div>
              <div className="cd-info-item">
                <p className="cd-info-label">Card Number</p>
                <p className="cd-info-value">{selectedCard.number}</p>
              </div>
              <div className="cd-info-item">
                <p className="cd-info-label">Expiry Date</p>
                <p className="cd-info-value">{selectedCard.expiry}</p>
              </div>
              <div className="cd-info-item">
                <p className="cd-info-label">Status</p>
                <p className={`cd-info-value ${selectedCard.status === "Active" ? "text--active" : "text--frozen"}`}>
                  {selectedCard.status}
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}