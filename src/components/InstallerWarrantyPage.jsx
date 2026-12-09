import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { registerWarranty } from '../data/warrantyStore';
import { isEmailJSConfigured, sendWarrantyConfirmationEmail } from '../services/emailService';

const INSTALLER_SESSION_KEY = 'takamasu_installer_session_v1';

export default function InstallerWarrantyPage() {
  const [searchParams] = useSearchParams();
  const initialCode = searchParams.get('code') || '';

  const [installer, setInstaller] = useState(() => {
    try {
      const saved = sessionStorage.getItem(INSTALLER_SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Login state
  const [installerId, setInstallerId] = useState('INST-104');
  const [installerName, setInstallerName] = useState('Takamasu Certified Studio');
  const [pin, setPin] = useState('1234');
  const [loginError, setLoginError] = useState('');

  // Registration form state
  const [warrantyCode, setWarrantyCode] = useState(initialCode);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [vehicleInfo, setVehicleInfo] = useState('');
  const [installationDate, setInstallationDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [warrantyYears, setWarrantyYears] = useState('10');

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitResult, setSubmitResult] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    if (!installerId.trim() || !installerName.trim() || pin.trim().length < 4) {
      setLoginError('Please enter your Installer ID, Studio Name, and a 4+ digit PIN.');
      return;
    }
    const session = {
      id: installerId.trim().toUpperCase(),
      name: installerName.trim(),
    };
    sessionStorage.setItem(INSTALLER_SESSION_KEY, JSON.stringify(session));
    setInstaller(session);
  };

  const handleLogout = () => {
    sessionStorage.removeItem(INSTALLER_SESSION_KEY);
    setInstaller(null);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitResult(null);
    setSubmitting(true);

    try {
      const updated = registerWarranty(warrantyCode, {
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
        vehicleInfo: vehicleInfo.trim(),
        installationDate,
        warrantyYears: Number(warrantyYears),
        installerName: installer.name,
        installerId: installer.id,
      });

      const emailStatus = await sendWarrantyConfirmationEmail({
        toEmail: customerEmail.trim(),
        customerName: customerName.trim(),
        warrantyCode: updated.code,
        productName: updated.productName,
        vehicleInfo: vehicleInfo.trim(),
        installationDate,
        warrantyYears,
        installerName: installer.name,
      });

      setSubmitResult({
        record: updated,
        emailStatus,
      });
    } catch (err) {
      setSubmitError(err.message || 'Failed to register warranty.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <Link to="/" style={styles.brandLink}>
            TAKAMASU PPF
          </Link>
          <div style={styles.navLinks}>
            <Link to="/warranty/scan" style={styles.navLink}>
              QR Scan
            </Link>
            <Link to="/warranty/check" style={styles.navLink}>
              Check Warranty
            </Link>
          </div>
        </div>

        {!installer ? (
          <div style={styles.card}>
            <span style={styles.eyebrow}>CERTIFIED INSTALLER PORTAL</span>
            <h1 style={styles.title}>Installer Login</h1>
            <p style={styles.subtitle}>
              Log in to register a customer&apos;s unique warranty code and trigger their
              confirmation email.
            </p>

            <form onSubmit={handleLogin} style={styles.stack}>
              <Field label="Installer ID">
                <input
                  type="text"
                  value={installerId}
                  onChange={(e) => setInstallerId(e.target.value)}
                  style={styles.input}
                  required
                />
              </Field>
              <Field label="Studio / Installer Name">
                <input
                  type="text"
                  value={installerName}
                  onChange={(e) => setInstallerName(e.target.value)}
                  style={styles.input}
                  required
                />
              </Field>
              <Field label="Access PIN">
                <input
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  style={styles.input}
                  required
                />
              </Field>
              {loginError && <div style={styles.errorBox}>{loginError}</div>}
              <button type="submit" style={styles.primaryBtn}>
                Log In to Portal
              </button>
            </form>
          </div>
        ) : (
          <div style={styles.card}>
            <div style={styles.topRow}>
              <div>
                <span style={styles.eyebrow}>INSTALLER: {installer.id}</span>
                <h1 style={styles.title}>Register Customer Warranty</h1>
              </div>
              <button type="button" onClick={handleLogout} style={styles.secondaryBtn}>
                Log Out
              </button>
            </div>

            {!isEmailJSConfigured() && (
              <div style={styles.infoBanner}>
                EmailJS is currently in <strong>Demo Mode</strong>. Add{' '}
                <code>VITE_EMAILJS_SERVICE_ID</code>, <code>VITE_EMAILJS_TEMPLATE_ID</code>, and{' '}
                <code>VITE_EMAILJS_PUBLIC_KEY</code> to <code>.env</code> to send real emails.
              </div>
            )}

            <form onSubmit={handleRegister} style={styles.stack}>
              <Field label="Unique Warranty Code *">
                <input
                  type="text"
                  value={warrantyCode}
                  onChange={(e) => setWarrantyCode(e.target.value)}
                  placeholder="e.g. TAKA-8F4K-92PX-7M1Q"
                  style={styles.input}
                  required
                />
              </Field>

              <div style={styles.twoCol}>
                <Field label="Customer Full Name *">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="John Doe"
                    style={styles.input}
                    required
                  />
                </Field>
                <Field label="Customer Email (for confirmation) *">
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="customer@example.com"
                    style={styles.input}
                    required
                  />
                </Field>
              </div>

              <div style={styles.twoCol}>
                <Field label="Customer Phone">
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+1 555-0100"
                    style={styles.input}
                  />
                </Field>
                <Field label="Vehicle / Application *">
                  <input
                    type="text"
                    value={vehicleInfo}
                    onChange={(e) => setVehicleInfo(e.target.value)}
                    placeholder="2026 BMW M3"
                    style={styles.input}
                    required
                  />
                </Field>
              </div>

              <div style={styles.twoCol}>
                <Field label="Installation Date *">
                  <input
                    type="date"
                    value={installationDate}
                    onChange={(e) => setInstallationDate(e.target.value)}
                    style={styles.input}
                    required
                  />
                </Field>
                <Field label="Warranty Duration *">
                  <select
                    value={warrantyYears}
                    onChange={(e) => setWarrantyYears(e.target.value)}
                    style={styles.input}
                  >
                    <option value="5">5 Years</option>
                    <option value="7">7 Years</option>
                    <option value="10">10 Years</option>
                  </select>
                </Field>
              </div>

              {submitError && <div style={styles.errorBox}>{submitError}</div>}

              <button type="submit" disabled={submitting} style={styles.primaryBtn}>
                {submitting ? 'Saving & Sending Email...' : 'Register Warranty & Send Email'}
              </button>
            </form>

            {submitResult && (
              <div style={styles.successBox}>
                <h2 style={styles.successTitle}>✓ Warranty Registered Successfully</h2>
                <p style={styles.successText}>
                  Code <strong>{submitResult.record.code}</strong> is now locked to{' '}
                  <strong>{submitResult.record.registration.customerName}</strong>.
                </p>
                <p style={styles.successText}>{submitResult.emailStatus.message}</p>
                <Link
                  to={`/warranty/check?code=${encodeURIComponent(submitResult.record.code)}`}
                  style={styles.primaryBtnLink}
                >
                  View Live Warranty Page →
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label style={styles.field}>
      <span style={styles.fieldLabel}>{label}</span>
      {children}
    </label>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#0b0d12',
    color: '#f3f4f6',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    padding: '24px 16px',
  },
  container: { maxWidth: 740, margin: '0 auto' },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
    flexWrap: 'wrap',
    gap: 12,
  },
  brandLink: {
    color: '#fff',
    fontWeight: 700,
    fontSize: 18,
    letterSpacing: '0.08em',
    textDecoration: 'none',
  },
  navLinks: { display: 'flex', gap: 16 },
  navLink: { color: '#9ca3af', textDecoration: 'none', fontSize: 14 },
  card: {
    background: '#141821',
    border: '1px solid #232936',
    borderRadius: 16,
    padding: 28,
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  eyebrow: { fontSize: 12, letterSpacing: '0.12em', color: '#60a5fa', fontWeight: 600 },
  title: { margin: '6px 0 10px', fontSize: 26, fontWeight: 700 },
  subtitle: { color: '#9ca3af', lineHeight: 1.6, marginBottom: 20 },
  infoBanner: {
    background: 'rgba(59, 130, 246, 0.12)',
    border: '1px solid rgba(59, 130, 246, 0.35)',
    color: '#bfdbfe',
    padding: '12px 14px',
    borderRadius: 10,
    fontSize: 13,
    marginBottom: 18,
    lineHeight: 1.5,
  },
  stack: { display: 'flex', flexDirection: 'column', gap: 14 },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: 14,
  },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  fieldLabel: { fontSize: 13, color: '#cbd5e1', fontWeight: 500 },
  input: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '11px 13px',
    borderRadius: 10,
    border: '1px solid #2d3546',
    background: '#0b0d12',
    color: '#fff',
    fontSize: 14,
  },
  primaryBtn: {
    marginTop: 6,
    padding: '13px 20px',
    borderRadius: 10,
    border: 'none',
    background: '#2563eb',
    color: '#fff',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: 15,
  },
  primaryBtnLink: {
    display: 'inline-block',
    marginTop: 10,
    padding: '10px 16px',
    borderRadius: 8,
    background: '#10b981',
    color: '#06281e',
    fontWeight: 700,
    textDecoration: 'none',
    fontSize: 14,
  },
  secondaryBtn: {
    padding: '8px 14px',
    borderRadius: 8,
    border: '1px solid #374151',
    background: 'transparent',
    color: '#e5e7eb',
    cursor: 'pointer',
    fontSize: 13,
  },
  errorBox: {
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.35)',
    color: '#fca5a5',
    padding: 12,
    borderRadius: 10,
    fontSize: 14,
  },
  successBox: {
    marginTop: 20,
    background: 'rgba(16, 185, 129, 0.12)',
    border: '1px solid rgba(16, 185, 129, 0.35)',
    borderRadius: 12,
    padding: 18,
  },
  successTitle: { margin: '0 0 8px', fontSize: 18, color: '#34d399' },
  successText: { margin: '0 0 8px', color: '#d1fae5', fontSize: 14, lineHeight: 1.5 },
};
