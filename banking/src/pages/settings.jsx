import { useState, useCallback } from "react";
import "../styles/setting.css";

const INITIAL = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  role: "",
  dept: "",
};

const ico = (d) => (
  <svg
    className="st-input-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    width="15"
    height="15"
    aria-hidden="true"
  >
    {d}
  </svg>
);

const UserIcon = () =>
  ico(
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </>
  );

const MailIcon = () =>
  ico(
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 7 10 7 10-7" />
    </>
  );

const PhoneIcon = () =>
  ico(
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 4.2 2 2 0 0 1 5 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2L9 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2-.4c1 .3 2 .6 2.9.7A2 2 0 0 1 22 17z" />
  );

const BriefcaseIcon = () =>
  ico(
    <>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </>
  );

const BuildingIcon = () =>
  ico(
    <>
      <path d="M3 21h18M3 7v14M21 7v14M6 3h12l3 4H3z" />
      <path d="M9 21v-4h6v4" />
    </>
  );

export default function Settings() {
  const [form, setForm] = useState(INITIAL);
  const [saved, setSaved] = useState(INITIAL);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(false);

  const isDirty = Object.keys(form).some((k) => form[k] !== saved[k]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleCancel = () => setForm(saved);

  const handleSave = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSaved(form);
    setLoading(false);
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  const initials = [form.firstName[0], form.lastName[0]]
    .filter(Boolean)
    .join("")
    .toUpperCase();

  const fieldClass = (key) =>
    `st-input${form[key] !== saved[key] ? " st-input--dirty" : ""}`;

  return (
    <div className="st-page">
      <div className="st-page-header">
        <div>
          <h1 className="st-page-title">
            Account Settings
            {isDirty && (
              <span className="st-badge-unsaved" aria-live="polite">
                <svg viewBox="0 0 8 8" width="7" height="7" aria-hidden="true">
                  <circle cx="4" cy="4" r="4" fill="currentColor" />
                </svg>
                Unsaved changes
              </span>
            )}
          </h1>
          <p className="st-page-sub">Manage your profile and preferences</p>
        </div>
        <div className="st-actions">
          <button
            type="button"
            className="st-btn st-btn--ghost"
            onClick={handleCancel}
            disabled={!isDirty || loading}
          >
            Cancel
          </button>
          <button
            type="button"
            className="st-btn st-btn--primary"
            onClick={handleSave}
            disabled={!isDirty || loading}
          >
            {loading && <span className="st-spinner" aria-label="Saving…" />}
            {loading ? "Saving…" : "Save changes"}
          </button>
        </div>
      </div>
      <div className="st-divider" />

      <div className="st-sections">
        {/* Avatar */}
        <section className="st-section" aria-labelledby="sec-avatar">
          <div className="st-sec-meta">
            <h2 className="st-sec-title" id="sec-avatar">
              Profile photo
            </h2>
            <p className="st-sec-desc">
              Click your avatar to update it. JPG or PNG, max 2 MB.
            </p>
          </div>
          <div className="st-sec-body">
            <div className="st-avatar-row">
              <button
                type="button"
                className="st-avatar"
                aria-label="Change profile photo"
              >
                {initials ? (
                  initials
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    width="22"
                    height="22"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                  </svg>
                )}
              </button>
              <div className="st-avatar-info">
                <strong>
                  {[form.firstName, form.lastName]
                    .filter(Boolean)
                    .join(" ") || "Your name"}
                </strong>
                Click the avatar to change your photo
              </div>
            </div>
          </div>
        </section>

        {/* Personal info */}
        <section className="st-section" aria-labelledby="sec-personal">
          <div className="st-sec-meta">
            <h2 className="st-sec-title" id="sec-personal">
              Personal info
            </h2>
            <p className="st-sec-desc">
              Your name and contact details visible to your team.
            </p>
          </div>
          <div className="st-sec-body">
            <div className="st-field-row">
              <div className="st-field">
                <label htmlFor="firstName" className="st-label">
                  First name
                </label>
                <div className="st-input-wrap">
                  <UserIcon />
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    className={fieldClass("firstName")}
                    placeholder="First name"
                    value={form.firstName}
                    onChange={handleChange}
                    autoComplete="given-name"
                  />
                </div>
              </div>
              <div className="st-field">
                <label htmlFor="lastName" className="st-label">
                  Last name
                </label>
                <div className="st-input-wrap">
                  <UserIcon />
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    className={fieldClass("lastName")}
                    placeholder="Last name"
                    value={form.lastName}
                    onChange={handleChange}
                    autoComplete="family-name"
                  />
                </div>
              </div>
            </div>
            <div className="st-field">
              <label htmlFor="email" className="st-label">
                Email address
              </label>
              <div className="st-input-wrap">
                <MailIcon />
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={fieldClass("email")}
                  placeholder="you@bankapp.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </div>
            </div>
            <div className="st-field">
              <label htmlFor="phone" className="st-label">
                Phone number
              </label>
              <div className="st-input-wrap">
                <PhoneIcon />
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className={fieldClass("phone")}
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Role & org */}
        <section className="st-section" aria-labelledby="sec-role">
          <div className="st-sec-meta">
            <h2 className="st-sec-title" id="sec-role">
              Role & organisation
            </h2>
            <p className="st-sec-desc">
              Your position and the department you belong to.
            </p>
          </div>
          <div className="st-sec-body">
            <div className="st-field-row">
              <div className="st-field">
                <label htmlFor="role" className="st-label">
                  Job title
                </label>
                <div className="st-input-wrap">
                  <BriefcaseIcon />
                  <input
                    id="role"
                    name="role"
                    type="text"
                    className={fieldClass("role")}
                    placeholder="Manager"
                    value={form.role}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="st-field">
                <label htmlFor="dept" className="st-label">
                  Department
                </label>
                <div className="st-input-wrap">
                  <BuildingIcon />
                  <select
                    id="dept"
                    name="dept"
                    className={fieldClass("dept")}
                    value={form.dept}
                    onChange={handleChange}
                  >
                    <option value="">Select department</option>
                    <option value="Finance">Finance</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Operations">Operations</option>
                    <option value="Risk & Compliance">Risk &amp; Compliance</option>
                    <option value="Customer Success">Customer Success</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div
        className={`st-toast${toast ? " st-toast--show" : ""}`}
        role="status"
        aria-live="polite"
      >
        <span className="st-toast-dot" />
        Changes saved successfully
      </div>
    </div>
  );
}

