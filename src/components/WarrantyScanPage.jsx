import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { getWarrantyByCodeAsync } from '../data/warrantyStore';

export default function WarrantyScanPage({ searchOpen, setSearchOpen }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const tokenFromUrl = searchParams.get('token') || '';
  const [manualToken, setManualToken] = useState(tokenFromUrl);
  const [copied, setCopied] = useState(false);

  const [warranty, setWarranty] = useState(null);

  useEffect(() => {
    let active = true;
    if (!tokenFromUrl) {
      setWarranty(null);
      return;
    }
    getWarrantyByCodeAsync(tokenFromUrl).then((res) => {
      if (active) setWarranty(res);
    });
    return () => {
      active = false;
    };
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
      // ignore clipboard errors
    }
  };

  const isRegistered = warranty?.status === 'registered';

  return (
    <div className="takamasu-page">
      <SiteHeader searchOpen={searchOpen} setSearchOpen={setSearchOpen} />

      <main className="site-main" style={styles.main}>
        <section style={styles.heroBand}>
          <div style={styles.container}>
            <span style={styles.eyebrow}>PRODUCT AUTHENTICATION</span>
            <h1 style={styles.heroTitle}>QR Warranty Verification</h1>
            <p style={styles.heroSubtitle}>
              Verify your genuine Takamasu Paint Protection Film and retrieve your unique
              warranty code.
            </p>
          </div>
        </section>

        <section style={styles.contentSection}>
          <div style={styles.container}>
            <div style={styles.card}>
              {!tokenFromUrl && (
                <form onSubmit={handleLookup} style={styles.form}>
                  <p style={styles.subtitle}>
                    Scan your product QR code or enter the token below to verify authenticity and
                    get your unique warranty code.
                  </p>
                  <div style={styles.inputRow}>
                    <input
                      type="text"
                      value={manualToken}
                      onChange={(e) => setManualToken(e.target.value)}
                      placeholder="e.g. T75-4K9M-2P7X-8Q3N"
                      style={styles.input}
                    />
                    <button type="submit" style={styles.primaryBtn}>
                      Verify Token
                    </button>
                  </div>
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
                <div>
                  <div style={styles.badge}>✓ Authentic Takamasu Product</div>
                  <p style={styles.subtitle}>
                    Your product is genuine. Share the unique warranty code below with your
                    certified installer so they can register your warranty.
                  </p>

                  <div style={styles.codeBox}>
                    <div>
                      <div style={styles.codeLabel}>UNIQUE WARRANTY CODE</div>
                      <div style={styles.codeValue}>{warranty.code}</div>
                    </div>
                    <button type="button" onClick={handleCopy} style={styles.copyBtn}>
                      {copied ? '✓ Copied' : 'Copy Code'}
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
                      <span
                        style={{
                          ...styles.metaValue,
                          color: isRegistered ? '#059669' : '#d97706',
                        }}
                      >
                        {isRegistered
                          ? 'Registered'
                          : 'Unregistered — Not yet installed on any vehicle'}
                      </span>
                    </div>
                  </div>

                  {isRegistered && (
                    <div style={styles.actions}>
                      <Link
                        to={`/warranty/check?code=${encodeURIComponent(warranty.code)}`}
                        style={styles.primaryBtnLink}
                      >
                        View Registered Warranty
                      </Link>
                    </div>
                  )}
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

const styles = {
  main: {
    background: '#f8fafc',
    minHeight: '72vh',
    color: '#0f172a',
  },
  heroBand: {
    background: 'linear-gradient(135deg, #0b1120 0%, #162238 100%)',
    color: '#ffffff',
    padding: '56px 20px 44px',
    textAlign: 'center',
  },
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
  eyebrow: {
    fontSize: 12,
    letterSpacing: '0.14em',
    color: '#60a5fa',
    fontWeight: 700,
  },
  contentSection: {
    padding: '40px 20px 64px',
  },
  container: {
    maxWidth: 760,
    margin: '0 auto',
  },
  card: {
    background: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: 16,
    padding: '32px 28px',
    boxShadow: '0 12px 32px rgba(15, 23, 42, 0.06)',
  },
  subtitle: {
    color: '#475569',
    lineHeight: 1.65,
    marginBottom: 22,
    fontSize: 15,
  },
  form: { marginTop: 4 },
  inputRow: { display: 'flex', gap: 12, flexWrap: 'wrap' },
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
    padding: '13px 22px',
    borderRadius: 10,
    background: '#0f172a',
    color: '#ffffff',
    fontWeight: 600,
    textDecoration: 'none',
    fontSize: 15,
  },
  secondaryBtn: {
    padding: '10px 18px',
    borderRadius: 10,
    border: '1px solid #cbd5e1',
    background: '#ffffff',
    color: '#0f172a',
    cursor: 'pointer',
    fontWeight: 600,
  },
  badge: {
    display: 'inline-block',
    padding: '7px 14px',
    borderRadius: 999,
    background: '#ecfdf5',
    border: '1px solid #a7f3d0',
    color: '#047857',
    fontWeight: 700,
    fontSize: 14,
    marginBottom: 16,
  },
  codeBox: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 14,
    background: '#f1f5f9',
    border: '1.5px dashed #3b82f6',
    borderRadius: 12,
    padding: '18px 20px',
    marginBottom: 22,
    flexWrap: 'wrap',
  },
  codeLabel: {
    fontSize: 11,
    color: '#64748b',
    letterSpacing: '0.1em',
    fontWeight: 700,
  },
  codeValue: {
    fontSize: 22,
    fontWeight: 800,
    letterSpacing: '0.06em',
    marginTop: 4,
    color: '#0f172a',
  },
  copyBtn: {
    padding: '10px 18px',
    borderRadius: 8,
    border: 'none',
    background: '#2563eb',
    color: '#ffffff',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: 14,
  },
  metaGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
    gap: 14,
    marginBottom: 24,
  },
  metaItem: {
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: 10,
    padding: 14,
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  metaLabel: { fontSize: 12, color: '#64748b', fontWeight: 600 },
  metaValue: { fontSize: 14, fontWeight: 700, color: '#0f172a' },
  actions: { display: 'flex', gap: 12 },
  errorBox: {
    background: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: 12,
    padding: 20,
  },
  errorTitle: { margin: '0 0 8px', fontSize: 18, color: '#b91c1c' },
  errorText: { color: '#991b1b', marginBottom: 16 },
};
