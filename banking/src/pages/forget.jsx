import { useState, useId } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Forget.css";

export default function Forget() {
  const navigate  = useNavigate();
  const emailId   = useId();

  const [email,   setEmail]   = useState("");
  const [error,   setError]   = useState("");
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const emailRegex  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const emailValid  = emailRegex.test(email);
  const emailError  = touched && !emailValid ? "Veuillez entrer une adresse e-mail valide." : "";
  const inputClass  = `fg-input${touched ? (emailValid ? " fg-input--valid" : " fg-input--invalid") : ""}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (!emailValid) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setSuccess(true);
  };

  /* ── Success state ── */
  if (success) {
    return (
      <div className="fg-wrap">
        <div className="fg-card">

          <div className="fg-logo">
            <div className="fg-logo-mark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" width="20" height="20" aria-hidden="true">
                <rect x="3" y="10" width="18" height="11" rx="2"/>
                <path d="M7 10V7a5 5 0 0 1 10 0v3"/>
              </svg>
            </div>
            <span className="fg-logo-name">BankApp</span>
          </div>

          <div className="fg-success-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.5" width="28" height="28">
              <circle cx="12" cy="12" r="10"/>
              <path d="m9 12 2 2 4-4"/>
            </svg>
          </div>

          <h1 className="fg-title">Vérifiez votre e-mail</h1>
          <p className="fg-sub">
            Nous avons envoyé un lien de réinitialisation à<br/>
            <strong className="fg-email-highlight">{email}</strong>
          </p>

          <p className="fg-hint">
            Vous ne voyez pas l'e-mail ? Vérifiez votre dossier spam ou
          </p>

          <button
            type="button"
            className="fg-submit"
            onClick={() => { setSuccess(false); setEmail(""); setTouched(false); }}
          >
            Réessayer avec un autre e-mail
          </button>

          <div className="fg-footer">
            <button
              type="button"
              className="fg-back"
              onClick={() => navigate("/")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" width="14" height="14" aria-hidden="true">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Retour à la connexion
            </button>
          </div>

        </div>
      </div>
    );
  }

  /* ── Main form ── */
  return (
    <div className="fg-wrap">
      <div className="fg-card">

        {/* Logo */}
        <div className="fg-logo">
          <div className="fg-logo-mark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.8" width="20" height="20" aria-hidden="true">
              <rect x="3" y="10" width="18" height="11" rx="2"/>
              <path d="M7 10V7a5 5 0 0 1 10 0v3"/>
            </svg>
          </div>
          <span className="fg-logo-name">BankApp</span>
        </div>

        {/* Heading */}
        <h1 className="fg-title">Mot de passe oublié ?</h1>
        <p className="fg-sub">
          Entrez votre adresse e-mail et nous vous enverrons un lien pour réinitialiser votre mot de passe.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>

          <div className="fg-field">
            <label htmlFor={emailId} className="fg-label">Adresse e-mail</label>
            <div className="fg-input-wrap">
              <svg className="fg-input-icon" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.8" width="15" height="15" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m2 7 10 7 10-7"/>
              </svg>
              <input
                id={emailId}
                type="email"
                className={inputClass}
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched(true)}
                autoComplete="email"
                aria-invalid={touched && !emailValid}
                aria-describedby={emailError ? `${emailId}-err` : undefined}
              />
            </div>
            {emailError && (
              <p id={`${emailId}-err`} className="fg-field-error" role="alert">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.8" width="13" height="13" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <circle cx="12" cy="16" r="0.5" fill="currentColor"/>
                </svg>
                {emailError}
              </p>
            )}
          </div>

          <button type="submit" className="fg-submit" disabled={loading}>
            {loading
              ? <><span className="fg-spinner" aria-label="Envoi en cours…" /> Envoi en cours…</>
              : "Envoyer le lien de réinitialisation"
            }
          </button>

        </form>

        {/* Back link */}
        <div className="fg-footer">
          <button
            type="button"
            className="fg-back"
            onClick={() => navigate("/")}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.8" width="14" height="14" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Retour à la connexion
          </button>
        </div>

      </div>
    </div>
  );
}