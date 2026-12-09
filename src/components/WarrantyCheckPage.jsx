import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { calculateRemainingWarranty, getWarrantyByCode } from '../data/warrantyStore';

export default function WarrantyCheckPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCode = searchParams.get('code') || '';
  const [codeInput, setCodeInput] = useState(initialCode);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const runLookup = (codeToCheck) => {
    setError('');
    const record = getWarrantyByCode(codeToCheck);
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
            <Link to="/installer/register-warranty" style={styles.navLink}>
              Installer Portal
            </Link>
          </div>
        </div>

        <div style={styles.card}>
          <span style={styles.eyebrow}>CUSTOMER PORTAL</span>
          <h1 style={styles.title}>Verify Your Warranty</h1>
          <p style={styles.subtitle}>
            Enter your unique warranty code to view your registration details and live remaining
            warranty coverage.
          </p>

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
              <h2 style={styles.pendingTitle}>Authentic Code — Not Yet Registered</h2>
              <p style={styles.pendingText}>
                Code <strong>{result.code}</strong> ({result.productName}) is genuine, but your
                installer has not registered it yet. Please share this code with your installer.
              </p>
            </div>
          )}

          {result && result.status === 'registered' && result.registration && (
            <div style={styles.detailsWrap}>
              <div style={styles.statusRow}>
                <span
                  style={{
                    ...styles.statusBadge,
                    background: remaining?.isExpired
                      ? 'rgba(239, 68, 68, 0.15)'
                      : 'rgba(16, 185, 129, 0.15)',
                    color: remaining?.isExpired ? '#f87171' : '#34d399',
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
                        Expires on {remaining.expirationDate} ({remaining.totalDaysRemaining} days
                        left)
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
  eyebrow: { fontSize: 12, letterSpacing: '0.12em', color: '#60a5fa', fontWeight: 600 },
  title: { margin: '8px 0 10px', fontSize: 28, fontWeight: 700 },
  subtitle: { color: '#9ca3af', lineHeight: 1.6, marginBottom: 20 },
  form: { display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 },
  input: {
    flex: 1,
    minWidth: 220,
    padding: '12px 14px',
    borderRadius: 10,
    border: '1px solid #2d3546',
    background: '#0b0d12',
    color: '#fff',
    fontSize: 15,
  },
  primaryBtn: {
    padding: '12px 22px',
    borderRadius: 10,
    border: 'none',
    background: '#2563eb',
    color: '#fff',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: 15,
  },
  errorBox: {
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.35)',
    color: '#fca5a5',
    padding: 14,
    borderRadius: 10,
  },
  pendingBox: {
    background: 'rgba(245, 158, 11, 0.1)',
    border: '1px solid rgba(245, 158, 11, 0.35)',
    padding: 18,
    borderRadius: 12,
  },
  pendingTitle: { margin: '0 0 6px', fontSize: 18, color: '#fbbf24' },
  pendingText: { margin: 0, color: '#fde68a', lineHeight: 1.5 },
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
    padding: '6px 12px',
    borderRadius: 999,
    fontWeight: 600,
    fontSize: 14,
  },
  codeTag: {
    fontFamily: 'monospace',
    fontSize: 14,
    color: '#9ca3af',
    background: '#0b0d12',
    padding: '6px 10px',
    borderRadius: 8,
  },
  countdownCard: {
    background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.18), rgba(16, 185, 129, 0.12))',
    border: '1px solid rgba(59, 130, 246, 0.35)',
    borderRadius: 12,
    padding: 18,
    marginBottom: 20,
  },
  countdownLabel: { fontSize: 11, letterSpacing: '0.1em', color: '#93c5fd', fontWeight: 600 },
  countdownValue: { fontSize: 26, fontWeight: 700, marginTop: 6 },
  countdownSub: { fontSize: 13, color: '#cbd5e1', marginTop: 4 },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 12,
  },
  detailItem: {
    background: '#0b0d12',
    border: '1px solid #1f2430',
    borderRadius: 10,
    padding: 12,
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  detailLabel: { fontSize: 12, color: '#9ca3af' },
  detailValue: { fontSize: 14, fontWeight: 600 },
};
