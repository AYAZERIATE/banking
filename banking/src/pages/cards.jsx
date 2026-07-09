import { useEffect, useMemo, useState } from "react";
import "../styles/cards.css";
import api from "../api/axios";

export default function Cards() {
  const [cards, setCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showNumber, setShowNumber] = useState(false);
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError("");
        const res = await api.get("/cards");
        const list = res?.data?.data || [];
        if (cancelled) return;
        setCards(list);
        setSelectedCard(list[0] || null);
      } catch (err) {
        if (!cancelled) setError(err?.response?.data?.message || "Failed to load cards");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const normalizedSelected = selectedCard || {
    id: 0,
    type: "",
    holder: "",
    number: "",
    expiry: "",
    status: "",
    limit: 0,
    spent: 0,
  };

  const spentPercent = useMemo(() => {
    const limit = Number(normalizedSelected.limit) || 0;
    const spent = Number(normalizedSelected.spent) || 0;
    if (!limit) return 0;
    return Math.round((spent / limit) * 100);
  }, [normalizedSelected.limit, normalizedSelected.spent]);

  const handleFreeze = async () => {
    if (!normalizedSelected?.id) return;
    const action = normalizedSelected.status === "Active" ? "Frozen" : "Active";

    try {
      setToast("");
      // Endpoint toggles/freezes status (as implemented in backend CardsController).
      await api.patch(`/cards/${normalizedSelected.id}/freeze`);
      setToast(`Card ${action === "Frozen" ? "frozen" : "unfrozen"} successfully`);

      // Refresh cards so UI matches backend.
      const res = await api.get("/cards");
      const list = res?.data?.data || [];
      setCards(list);
      const nextSelected = list.find((c) => c.id === normalizedSelected.id) || list[0] || null;
      setSelectedCard(nextSelected);
      setShowNumber(false);
    } catch (err) {
      setToast(err?.response?.data?.message || "Card action failed");
    } finally {
      setTimeout(() => setToast(""), 3000);
    }
  };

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

      {loading ? null : error ? (
        <div style={{ padding: 16, color: "#fff" }}>{error}</div>
      ) : (
        <div className="cd-body">
          <div className="cd-left">
            <p className="cd-section-label">Your Cards</p>
            <div className="cd-list">
              {cards.map((card) => (
                <div
                  key={card.id}
                  className={`cd-card${selectedCard?.id === card.id ? " active" : ""}${card.status === "Frozen" ? " frozen" : ""}`}
                  onClick={() => {
                    setSelectedCard(card);
                    setShowNumber(false);
                  }}
                >
                  <div className="cd-card-top">
                    <span className="cd-card-type">{card.type}</span>
                    <span className={`cd-card-status ${card.status === "Active" ? "status--active" : "status--frozen"}`}>{card.status}</span>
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

            <div
              className={`cd-detail`}
            >
              <div className={`cd-visual${normalizedSelected.status === "Frozen" ? " cd-visual--frozen" : ""}`}>
                <div className="cd-visual-top">
                  <div className="cd-chip">
                    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden="true">
                      <rect x="2" y="8" width="28" height="16" rx="3" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                      <line x1="11" y1="8" x2="11" y2="24" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                      <line x1="21" y1="8" x2="21" y2="24" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                      <line x1="2" y1="16" x2="30" y2="16" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                    </svg>
                  </div>
                  <span className="cd-visual-type">{normalizedSelected.type}</span>
                </div>
                <p className="cd-visual-number">{showNumber ? "1234 5678 9012 4589" : normalizedSelected.number}</p>
                <div className="cd-visual-bottom">
                  <div>
                    <p className="cd-visual-label">Card Holder</p>
                    <p className="cd-visual-value">{normalizedSelected.holder}</p>
                  </div>
                  <div>
                    <p className="cd-visual-label">Expires</p>
                    <p className="cd-visual-value">{normalizedSelected.expiry}</p>
                  </div>
                  {normalizedSelected.status === "Frozen" && (
                    <div className="cd-frozen-overlay">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28" aria-hidden="true">
                        <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07" />
                      </svg>
                      Frozen
                    </div>
                  )}
                </div>
              </div>

              <div className="cd-actions">
                <button className="cd-btn cd-btn--ghost" onClick={() => setShowNumber((v) => !v)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="14" height="14" aria-hidden="true">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  {showNumber ? "Hide" : "Show"} Number
                </button>
                <button
                  className={`cd-btn ${normalizedSelected.status === "Active" ? "cd-btn--freeze" : "cd-btn--primary"}`}
                  onClick={handleFreeze}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="14" height="14" aria-hidden="true">
                    <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07" />
                  </svg>
                  {normalizedSelected.status === "Active" ? "Freeze Card" : "Unfreeze Card"}
                </button>
              </div>

              <div className="cd-limit">
                <div className="cd-limit-header">
                  <p className="cd-limit-label">Monthly Spending</p>
                  <p className="cd-limit-value">
                    ${Number(normalizedSelected.spent).toLocaleString()} <span>/ ${Number(normalizedSelected.limit).toLocaleString()}</span>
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
                  <p className="cd-info-value">{normalizedSelected.type}</p>
                </div>
                <div className="cd-info-item">
                  <p className="cd-info-label">Card Number</p>
                  <p className="cd-info-value">{normalizedSelected.number}</p>
                </div>
                <div className="cd-info-item">
                  <p className="cd-info-label">Expiry Date</p>
                  <p className="cd-info-value">{normalizedSelected.expiry}</p>
                </div>
                <div className="cd-info-item">
                  <p className="cd-info-label">Status</p>
                  <p className={`cd-info-value ${normalizedSelected.status === "Active" ? "text--active" : "text--frozen"}`}>{normalizedSelected.status}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

