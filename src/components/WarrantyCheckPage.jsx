import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { calculateRemainingWarranty, getWarrantyByCodeAsync } from '../data/warrantyStore';

export default function WarrantyCheckPage({ searchOpen, setSearchOpen }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCode = searchParams.get('code') || '';
  const [codeInput, setCodeInput] = useState(initialCode);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const runLookup = async (codeToCheck) => {
    setError('');
    const record = await getWarrantyByCodeAsync(codeToCheck);
    if (!record) {
      setResult(null);
      setError('No warranty record found for that code. Please check and try again.');
      return;
    }
    setResult(record);
  };

  useEffect(() => {
    if (initialCode) {
      runLookup(initialCode);
    }
  }, [initialCode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = codeInput.trim().toUpperCase();
    if (!trimmed) return;
    setSearchParams({ code: trimmed });
    runLookup(trimmed);
  };

  const remaining =
    result?.status === 'registered' && result.registration
      ? calculateRemainingWarranty(
          result.registration.installationDate,
          result.registration.warrantyYears
        )
      : null;

  return (
    <div className="takamasu-page">
      <SiteHeader searchOpen={searchOpen} setSearchOpen={setSearchOpen} />

      <main className="site-main" style={styles.main}>
        <section style={styles.heroBand}>
          <div style={styles.container}>
            <span style={styles.eyebrow}>CUSTOMER PORTAL</span>
            <h1 style={styles.heroTitle}>Verify Your Warranty</h1>
            <p style={styles.heroSubtitle}>
              Enter your unique warranty code to view your registration details and live remaining
              warranty coverage.
            </p>
          </div>
        </section>

        <section style={styles.contentSection}>
          <div style={styles.container}>
            <div style={styles.card}>
              <form onSubmit={handleSubmit} style={styles.form}>
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="Enter warranty code (e.g. TAKA-5P2M-88LX-4J6Z)"
                  style={styles.input}
                />
                <button type="submit" style={styles.primaryBtn}>
                  Verify Warranty
                </button>
              </form>

              {error && <div style={styles.errorBox}>{error}</div>}

              {result && result.status === 'unregistered' && (
                <div style={styles.pendingBox}>
                  <h2 style={styles.pendingTitle}>Unregistered — Not Yet Installed on Any Vehicle</h2>
                  <p style={styles.pendingText}>
                    Code <strong>{result.code}</strong> ({result.productName}) is genuine, but it
                    has not been registered by an installer yet. Please share this code with your
                    certified installer.
                  </p>
                </div>
              )}

              {result && result.status === 'registered' && result.registration && (
                <div style={styles.detailsWrap}>
                  <div style={styles.statusRow}>
                    <span
                      style={{
                        ...styles.statusBadge,
                        background: remaining?.isExpired ? '#fef2f2' : '#ecfdf5',
                        color: remaining?.isExpired ? '#b91c1c' : '#047857',
                        border: remaining?.isExpired ? '1px solid #fecaca' : '1px solid #a7f3d0',
                      }}
                    >
                      {remaining?.isExpired ? 'Warranty Expired' : '✓ Active Warranty'}
                    </span>
                    <span style={styles.codeTag}>{result.code}</span>
                  </div>

                  {remaining && (
                    <div style={styles.countdownCard}>
                      <div style={styles.countdownLabel}>LIVE REMAINING WARRANTY</div>
                      {remaining.isExpired ? (
                        <div style={styles.countdownValue}>
                          Expired on {remaining.expirationDate}
                        </div>
                      ) : (
                        <>
                          <div style={styles.countdownValue}>
                            {remaining.years}y {remaining.months}m {remaining.days}d remaining
                          </div>
                          <div style={styles.countdownSub}>
                            Expires on {remaining.expirationDate} ({remaining.totalDaysRemaining}{' '}
                            days left)
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  <div style={styles.grid}>
                    <Detail label="Customer Name" value={result.registration.customerName} />
                    <Detail label="Customer Email" value={result.registration.customerEmail} />
                    <Detail label="Vehicle / Application" value={result.registration.vehicleInfo} />
                    <Detail label="Product" value={result.productName} />
                    <Detail label="Installation Date" value={result.registration.installationDate} />
                    <Detail
                      label="Coverage Term"
                      value={`${result.registration.warrantyYears} Years`}
                    />
                    <Detail label="Certified Installer" value={result.registration.installerName} />
                    <Detail label="Batch Number" value={result.batchNumber} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div style={styles.detailItem}>
      <span style={styles.detailLabel}>{label}</span>
      <span style={styles.detailValue}>{value || '—'}</span>
    </div>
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
  form: { display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 22 },
  input: {
    flex: 1,
    minWidth: 220,
    padding: '13px 16px',
    borderRadius: 10,
    border: '1px solid #cbd5e1',
    background: '#ffffff',
    color: '#0f172a',
    fontSize: 15,
  },
  primaryBtn: {
    padding: '13px 24px',
    borderRadius: 10,
    border: 'none',
    background: '#0f172a',
    color: '#ffffff',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: 15,
  },
  errorBox: {
    background: '#fef2f2',
    border: '1px solid #fecaca',
    color: '#b91c1c',
    padding: 14,
    borderRadius: 10,
  },
  pendingBox: {
    background: '#fffbeb',
    border: '1px solid #fde68a',
    padding: 18,
    borderRadius: 12,
  },
  pendingTitle: { margin: '0 0 6px', fontSize: 18, color: '#b45309' },
  pendingText: { margin: 0, color: '#92400e', lineHeight: 1.55 },
  detailsWrap: { marginTop: 12 },
  statusRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    flexWrap: 'wrap',
    gap: 8,
  },
  statusBadge: {
    padding: '7px 14px',
    borderRadius: 999,
    fontWeight: 700,
    fontSize: 14,
  },
  codeTag: {
    fontFamily: 'monospace',
    fontSize: 14,
    color: '#334155',
    background: '#f1f5f9',
    padding: '6px 12px',
    borderRadius: 8,
    fontWeight: 600,
  },
  countdownCard: {
    background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
    color: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 22,
  },
  countdownLabel: { fontSize: 11, letterSpacing: '0.12em', color: '#93c5fd', fontWeight: 700 },
  countdownValue: { fontSize: 28, fontWeight: 800, marginTop: 6 },
  countdownSub: { fontSize: 13, color: '#cbd5e1', marginTop: 4 },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
    gap: 14,
  },
  detailItem: {
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: 10,
    padding: 14,
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  detailLabel: { fontSize: 12, color: '#64748b', fontWeight: 600 },
  detailValue: { fontSize: 14, fontWeight: 700, color: '#0f172a' },
};
