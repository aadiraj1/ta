import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { registerWarrantyAsync } from '../data/warrantyStore';
import { sendWarrantyConfirmationEmail } from '../services/emailService';

const INSTALLER_SESSION_KEY = 'takamasu_installer_session_v1';

export default function InstallerWarrantyPage({ searchOpen, setSearchOpen }) {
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

  const [installerId, setInstallerId] = useState('INST-104');
  const [installerName, setInstallerName] = useState('Takamasu Certified Studio');
  const [pin, setPin] = useState('1234');
  const [loginError, setLoginError] = useState('');

  const [warrantyCode, setWarrantyCode] = useState(initialCode);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [vehicleInfo, setVehicleInfo] = useState('');
  const [installationDate, setInstallationDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [warrantyYears, setWarrantyYears] = useState(
    initialCode.toUpperCase().startsWith('T75-') ? '6' : '8'
  );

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
      const updated = await registerWarrantyAsync(warrantyCode, {
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
        vehicleInfo: vehicleInfo.trim(),
        installationDate,
        warrantyYears: Number(warrantyYears),
        installerName: installer.name,
        installerId: installer.id,
      });

      await sendWarrantyConfirmationEmail({
        toEmail: customerEmail.trim(),
        customerName: customerName.trim(),
        warrantyCode: updated.code,
        productName: updated.productName,
        vehicleInfo: vehicleInfo.trim(),
        installationDate,
        warrantyYears,
        installerName: installer.name,
      });

      setSubmitResult({ record: updated });
    } catch (err) {
      setSubmitError(err.message || 'Failed to register warranty.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="takamasu-page">
      <SiteHeader searchOpen={searchOpen} setSearchOpen={setSearchOpen} />

      <main className="site-main" style={styles.main}>
        <section style={styles.heroBand}>
          <div style={styles.container}>
            <span style={styles.eyebrow}>CERTIFIED INSTALLER PORTAL</span>
            <h1 style={styles.heroTitle}>
              {installer ? 'Register Customer Warranty' : 'Installer Login'}
            </h1>
            <p style={styles.heroSubtitle}>
              {installer
                ? `Logged in as ${installer.name} (${installer.id})`
                : 'Log in to register a customer warranty code and activate coverage.'}
            </p>
          </div>
        </section>

        <section style={styles.contentSection}>
          <div style={styles.container}>
            {!installer ? (
              <div style={styles.card}>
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
                  <h2 style={styles.cardTitle}>Warranty Registration Form</h2>
                  <button type="button" onClick={handleLogout} style={styles.secondaryBtn}>
                    Log Out
                  </button>
                </div>

                <form onSubmit={handleRegister} style={styles.stack}>
                  <Field label="Unique Warranty Code *">
                    <input
                      type="text"
                      value={warrantyCode}
                      onChange={(e) => setWarrantyCode(e.target.value)}
                      placeholder="e.g. T75-4K9M-2P7X-8Q3N"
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
                    <Field label="Customer Email *">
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
                        <option value="5">5 Years (Color PPF)</option>
                        <option value="6">6 Years (7.5 mil PPF)</option>
                        <option value="8">8 Years (8.5 mil PPF)</option>
                      </select>
                    </Field>
                  </div>

                  {submitError && <div style={styles.errorBox}>{submitError}</div>}

                  <button type="submit" disabled={submitting} style={styles.primaryBtn}>
                    {submitting ? 'Submitting...' : 'Submit Warranty Registration'}
                  </button>
                </form>

                {submitResult && (
                  <div style={styles.successBox}>
                    <h3 style={styles.successTitle}>✓ Successfully Submitted</h3>
                    <p style={styles.successText}>
                      Code <strong>{submitResult.record.code}</strong> is now registered to{' '}
                      <strong>{submitResult.record.registration.customerName}</strong>. Our company
                      will verify it and send a confirmation email to both the customer and the
                      installer.
                    </p>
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
        </section>
      </main>

      <SiteFooter />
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
  main: { background: '#f8fafc', minHeight: '72vh', color: '#0f172a' },
  heroBand: {
    background: 'linear-gradient(135deg, #0b1120 0%, #162238 100%)',
    color: '#ffffff',
    padding: '56px 20px 44px',
    textAlign: 'center',
  },
  eyebrow: { fontSize: 12, letterSpacing: '0.14em', color: '#60a5fa', fontWeight: 700 },
  heroTitle: {
    margin: '10px 0 12px',
    fontSize: 'clamp(28px, 4vw, 40px)',
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  heroSubtitle: {
    margin: '0 auto',
    maxWidth: 600,
    color: '#cbd5e1',
    fontSize: 16,
    lineHeight: 1.6,
  },
  contentSection: { padding: '40px 20px 64px' },
  container: { maxWidth: 800, margin: '0 auto' },
  card: {
    background: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: 16,
    padding: '32px 28px',
    boxShadow: '0 12px 32px rgba(15, 23, 42, 0.06)',
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
    flexWrap: 'wrap',
  },
  cardTitle: { margin: 0, fontSize: 20, fontWeight: 700, color: '#0f172a' },
  stack: { display: 'flex', flexDirection: 'column', gap: 16 },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: 16,
  },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  fieldLabel: { fontSize: 13, color: '#334155', fontWeight: 600 },
  input: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '12px 14px',
    borderRadius: 10,
    border: '1px solid #cbd5e1',
    background: '#ffffff',
    color: '#0f172a',
    fontSize: 14,
  },
  primaryBtn: {
    marginTop: 6,
    padding: '13px 22px',
    borderRadius: 10,
    border: 'none',
    background: '#0f172a',
    color: '#ffffff',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: 15,
  },
  primaryBtnLink: {
    display: 'inline-block',
    marginTop: 10,
    padding: '10px 18px',
    borderRadius: 8,
    background: '#047857',
    color: '#ffffff',
    fontWeight: 600,
    textDecoration: 'none',
    fontSize: 14,
  },
  secondaryBtn: {
    padding: '8px 16px',
    borderRadius: 8,
    border: '1px solid #cbd5e1',
    background: '#ffffff',
    color: '#0f172a',
    cursor: 'pointer',
    fontSize: 13,
    fontWeight: 600,
  },
  errorBox: {
    background: '#fef2f2',
    border: '1px solid #fecaca',
    color: '#b91c1c',
    padding: 12,
    borderRadius: 10,
    fontSize: 14,
  },
  successBox: {
    marginTop: 22,
    background: '#ecfdf5',
    border: '1px solid #a7f3d0',
    borderRadius: 12,
    padding: 20,
  },
  successTitle: { margin: '0 0 8px', fontSize: 18, color: '#047857' },
  successText: { margin: '0 0 8px', color: '#065f46', fontSize: 14, lineHeight: 1.55 },
};
