import { useState, useId } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";
import { register } from "../api/auth";

export default function Register() {
  const navigate = useNavigate();
  const nameId = useId();
  const emailId = useId();
  const pwdId = useId();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  const [loading, setLoading] = useState(false);
  const [globalError, setGlobalError] = useState("");
  const [touched, setTouched] = useState({ name: false, email: false, password: false });

  const nameValid = name.trim().length > 0;
  const emailValid = /.+@.+\..+/.test(email);
  const passwordValid = password.length >= 6;

  const nameError = touched.name && !nameValid ? "Veuillez saisir votre nom" : "";
  const emailError = touched.email && !emailValid ? "Veuillez entrer une adresse e-mail valide" : "";
  const passwordError = touched.password && !passwordValid ? "Minimum 6 caractères requis" : "";

  const fieldClass = (key, valid) => {
    if (!touched[key]) return "lf-input";
    return `lf-input ${valid ? "lf-input--valid" : "lf-input--invalid"}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, password: true });

    if (!nameValid || !emailValid || !passwordValid) {
      setGlobalError("Veuillez corriger les erreurs ci-dessus.");
      return;
    }

    setGlobalError("");
    setLoading(true);
    try {
      const res = await register({ name, email, password });
      if (res?.data?.token) {
        localStorage.setItem("bankToken", res.data.token);
      }
      navigate("/dashboard");
    } catch (err) {
      const msg = err?.response?.data?.message || err?.response?.data?.errors?.email?.[0] || err?.response?.data?.errors?.password?.[0] || "Connexion impossible";
      setGlobalError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lf-wrap">
      <div className="lf-card">
        <div className="lf-logo">
          <div className="lf-logo-mark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20" aria-hidden="true">
              <rect x="3" y="10" width="18" height="11" rx="2"/>
              <path d="M7 10V7a5 5 0 0 1 10 0v3"/>
            </svg>
          </div>
          <span className="lf-logo-name">BankApp</span>
        </div>

        <h1 className="lf-title">Créer un compte</h1>
        <p className="lf-sub">Entrez vos informations pour commencer</p>

        <div className="lf-divider"><span>ou</span></div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="lf-field">
            <label htmlFor={nameId} className="lf-label">Nom</label>
            <div className="lf-input-wrap">
              <svg className="lf-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16" aria-hidden="true">
                <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
              </svg>
              <input
                id={nameId}
                type="text"
                className={fieldClass("name", nameValid)}
                placeholder="Votre nom"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                autoComplete="username"
                aria-invalid={touched.name && !nameValid}
                aria-describedby={nameError ? `${nameId}-err` : undefined}
              />
            </div>
            {nameError && (
              <p id={`${nameId}-err`} className="lf-field-error" role="alert">{nameError}</p>
            )}
          </div>

          <div className="lf-field">
            <label htmlFor={emailId} className="lf-label">Email</label>
            <div className="lf-input-wrap">
              <svg className="lf-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m2 7 10 7 10-7"/>
              </svg>
              <input
                id={emailId}
                type="email"
                className={fieldClass("email", emailValid)}
                placeholder="you@bankapp.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                autoComplete="email"
                aria-invalid={touched.email && !emailValid}
                aria-describedby={emailError ? `${emailId}-err` : undefined}
              />
            </div>
            {emailError && (
              <p id={`${emailId}-err`} className="lf-field-error" role="alert">{emailError}</p>
            )}
          </div>

          <div className="lf-field">
            <div className="lf-label-row">
              <label htmlFor={pwdId} className="lf-label">Mot de passe</label>
              <span className="lf-label-hint">min. 6 caractères</span>
            </div>
            <div className="lf-input-wrap">
              <svg className="lf-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16" aria-hidden="true">
                <rect x="3" y="10" width="18" height="11" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/>
              </svg>
              <input
                id={pwdId}
                type={showPwd ? "text" : "password"}
                className={fieldClass("password", passwordValid)}
                placeholder="Votre mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                autoComplete="new-password"
                aria-invalid={touched.password && !passwordValid}
                aria-describedby={passwordError ? `${pwdId}-err` : undefined}
              />
              <button
                type="button"
                className="lf-toggle-pwd"
                onClick={() => setShowPwd((v) => !v)}
                aria-label={showPwd ? "Masquer le mot de passe" : "Afficher le mot de passe"}
              >
                {showPwd ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
            {passwordError && (
              <p id={`${pwdId}-err`} className="lf-field-error" role="alert">{passwordError}</p>
            )}
          </div>

          {globalError && (
            <div className="lf-error" role="alert">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="15" height="15" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><circle cx="12" cy="16" r="0.5" fill="currentColor"/>
              </svg>
              {globalError}
            </div>
          )}

          <button type="submit" className="lf-submit" disabled={loading}>
            {loading ? <span className="lf-spinner" aria-label="Chargement…" /> : "Créer un compte"}
          </button>
        </form>

        <div className="lf-footer">
          <a href="/" onClick={(e) => { e.preventDefault(); navigate("/"); }}>
            Déjà un compte ? Se connecter
          </a>
        </div>
      </div>
    </div>
  );
}

