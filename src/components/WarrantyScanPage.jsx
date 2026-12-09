import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getWarrantyByCode } from '../data/warrantyStore';

export default function WarrantyScanPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tokenFromUrl = searchParams.get('token') || '';
  const [manualToken, setManualToken] = useState(tokenFromUrl);
  const [copied, setCopied] = useState(false);

  const warranty = useMemo(() => {
    if (!tokenFromUrl) return null;
    return getWarrantyByCode(tokenFromUrl);
  }, [tokenFromUrl]);

  const handleLookup = (e) => {
    e.preventDefault();
    if (!manualToken.trim()) return;
    setSearchParams({ token: manualToken.trim().toUpperCase() });
  };

  const handleCopy = async () => {
    if (!warranty?.code) return;
    try {
      await navigator.clipboard.writeText(warranty.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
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
            <Link to="/warranty/check" style={styles.navLink}>
              Check Warranty
            </Link>
            <Link to="/installer/register-warranty" style={styles.navLink}>
              Installer Portal
            </Link>
          </div>
        </div>

        <div style={styles.card}>
          <span style={styles.eyebrow}>PRODUCT AUTHENTICATION</span>
          <h1 style={styles.title}>QR Warranty Verification</h1>

          {!tokenFromUrl && (
            <form onSubmit={handleLookup} style={styles.form}>
              <p style={styles.subtitle}>
                Scan your product QR code or enter the token below to verify authenticity and get
                your unique warranty code.
              </p>
              <div style={styles.inputRow}>
                <input
                  type="text"
                  value={manualToken}
                  onChange={(e) => setManualToken(e.target.value)}
                  placeholder="e.g. TAKA-8F4K-92PX-7M1Q"
                  style={styles.input}
                />
                <button type="submit" style={styles.primaryBtn}>
                  Verify Token
                </button>
              </div>
              <p style={styles.hint}>
                Demo tokens: <code>TAKA-8F4K-92PX-7M1Q</code> (unregistered) or{' '}
                <code>TAKA-5P2M-88LX-4J6Z</code> (registered)
              </p>
            </form>
          )}

          {tokenFromUrl && !warranty && (
            <div style={styles.errorBox}>
              <h2 style={styles.errorTitle}>Invalid or Unrecognized QR Token</h2>
              <p style={styles.errorText}>
                The token <strong>{tokenFromUrl}</strong> was not found in our system. Please
                contact support if you believe this is an error.
              </p>
              <button
                type="button"
                onClick={() => setSearchParams({})}
                style={styles.secondaryBtn}
              >
                Try Another Token
              </button>
            </div>
          )}

          {warranty && (
            <div style={styles.resultBox}>
              <div style={styles.badge}>✓ Authentic Takamasu Product</div>
              <p style={styles.subtitle}>
                Your product is genuine. Share the unique warranty code below with your certified
                installer so they can register your warranty.
              </p>

              <div style={styles.codeBox}>
                <div>
                  <div style={styles.codeLabel}>UNIQUE WARRANTY CODE</div>
                  <div style={styles.codeValue}>{warranty.code}</div>
                </div>
                <button type="button" onClick={handleCopy} style={styles.copyBtn}>
                  {copied ? 'Copied!' : 'Copy Code'}
                </button>
              </div>

              <div style={styles.metaGrid}>
                <div style={styles.metaItem}>
                  <span style={styles.metaLabel}>Product</span>
                  <span style={styles.metaValue}>{warranty.productName}</span>
                </div>
                <div style={styles.metaItem}>
                  <span style={styles.metaLabel}>Batch</span>
                  <span style={styles.metaValue}>{warranty.batchNumber}</span>
                </div>
                <div style={styles.metaItem}>
                  <span style={styles.metaLabel}>Status</span>
                  <span style={styles.metaValue}>
                    {warranty.status === 'registered' ? 'Registered' : 'Ready for Registration'}
                  </span>
                </div>
              </div>

              <div style={styles.actions}>
                {warranty.status === 'registered' ? (
                  <Link
                    to={`/warranty/check?code=${encodeURIComponent(warranty.code)}`}
                    style={styles.primaryBtnLink}
                  >
                    View Registered Warranty
                  </Link>
                ) : (
                  <Link
                    to={`/installer/register-warranty?code=${encodeURIComponent(warranty.code)}`}
                    style={styles.primaryBtnLink}
                  >
                    Installer? Register This Code →
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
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
  container: { maxWidth: 680, margin: '0 auto' },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
    flexWrap: 'wrap',
    gap: 12,
  },
  brandLink: {
    color: '#ffffff',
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
  eyebrow: {
    fontSize: 12,
    letterSpacing: '0.12em',
    color: '#60a5fa',
    fontWeight: 600,
  },
  title: { margin: '8px 0 16px', fontSize: 28, fontWeight: 700 },
  subtitle: { color: '#9ca3af', lineHeight: 1.6, marginBottom: 20 },
  form: { marginTop: 8 },
  inputRow: { display: 'flex', gap: 10, flexWrap: 'wrap' },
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
    padding: '12px 20px',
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
    padding: '12px 20px',
    borderRadius: 10,
    background: '#2563eb',
    color: '#fff',
    fontWeight: 600,
    textDecoration: 'none',
    fontSize: 15,
  },
  secondaryBtn: {
    padding: '10px 18px',
    borderRadius: 10,
    border: '1px solid #374151',
    background: 'transparent',
    color: '#e5e7eb',
    cursor: 'pointer',
  },
  hint: { marginTop: 14, fontSize: 13, color: '#6b7280' },
  resultBox: { marginTop: 8 },
  badge: {
    display: 'inline-block',
    padding: '6px 12px',
    borderRadius: 999,
    background: 'rgba(16, 185, 129, 0.14)',
    color: '#34d399',
    fontWeight: 600,
    fontSize: 14,
    marginBottom: 14,
  },
  codeBox: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    background: '#0b0d12',
    border: '1px dashed #3b82f6',
    borderRadius: 12,
    padding: '16px 18px',
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  codeLabel: { fontSize: 11, color: '#9ca3af', letterSpacing: '0.1em' },
  codeValue: { fontSize: 22, fontWeight: 700, letterSpacing: '0.06em', marginTop: 4 },
  copyBtn: {
    padding: '10px 16px',
    borderRadius: 8,
    border: 'none',
    background: '#1f2937',
    color: '#fff',
    fontWeight: 600,
    cursor: 'pointer',
  },
  metaGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: 12,
    marginBottom: 24,
  },
  metaItem: {
    background: '#0b0d12',
    border: '1px solid #1f2430',
    borderRadius: 10,
    padding: 12,
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  metaLabel: { fontSize: 12, color: '#9ca3af' },
  metaValue: { fontSize: 14, fontWeight: 600 },
  actions: { display: 'flex', gap: 12 },
  errorBox: {
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.35)',
    borderRadius: 12,
    padding: 20,
  },
  errorTitle: { margin: '0 0 8px', fontSize: 18, color: '#f87171' },
  errorText: { color: '#fca5a5', marginBottom: 16 },
};
