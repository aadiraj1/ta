import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStudioAuth } from '../context/StudioAuthContext';
import warrantyData from '../data/warranty.json';
import { getWarrantyByCodeAsync, registerWarrantyAsync } from '../data/warrantyStore';
import { sendWarrantyConfirmationEmail } from '../services/emailService';

const WARRANTY_BY_NUMBER = new Map(
  warrantyData.warranties.map((entry) => [entry.warrantyNumber.toUpperCase(), entry])
);

export function StudioLoginCard({
  title = 'Detailing Studio Login',
  subtitle = 'Sign in with your authorized detailing studio name (or username) and password to access the TAKAMASU Warranty Checker.',
  buttonLabel = 'Sign In & Continue',
  onSuccess
}) {
  const { loginStudio } = useStudioAuth();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = loginStudio(identifier, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError('');
    setPassword('');
    if (onSuccess) {
      onSuccess(result.studio);
    }
  };

  return (
    <section className="xpel-synth-card tk-studio-login-card" aria-labelledby="tk-studio-login-title">
      <div className="tk-manufacturer-label">AUTHORIZED STUDIO ACCESS</div>
      <h2 id="tk-studio-login-title" style={{ margin: '6px 0 8px', fontSize: 26 }}>
        {title}
      </h2>
      <p style={{ margin: '0 0 20px', color: '#4a4a55', lineHeight: 1.6 }}>
        {subtitle}
      </p>

      <form onSubmit={handleSubmit} className="tk-studio-login-form">
        <label className="tk-form-field">
          Detailing Studio Name or Username
          <input
            required
            autoComplete="username"
            name="studio-identifier"
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="e.g. Tokyo Apex Detailing Studio or tokyo-apex"
            className="xpel-light-input"
            style={{ width: '100%' }}
          />
        </label>

        <label className="tk-form-field">
          Password
          <input
            required
            autoComplete="current-password"
            name="studio-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter studio password"
            className="xpel-light-input"
            style={{ width: '100%' }}
          />
        </label>

        {error && (
          <div className="tk-warranty-alert tk-warranty-alert-error" role="alert">
            {error}
          </div>
        )}

        <button type="submit" className="xpel-btn-gold" style={{ width: 'fit-content' }}>
          {buttonLabel}
        </button>
      </form>
    </section>
  );
}

export default function WarrantyPortalSection() {
  const { studio, logoutStudio } = useStudioAuth();
  const [warrantyInput, setWarrantyInput] = useState('');
  const [verificationState, setVerificationState] = useState(null);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [vehicleInfo, setVehicleInfo] = useState('');
  const [installationDate, setInstallationDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [regSubmitting, setRegSubmitting] = useState(false);
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState('');

  const variantCards = useMemo(() => warrantyData.variants, []);

  const handleVerify = async (e) => {
    e.preventDefault();
    setRegError('');
    setRegSuccess('');
    const cleaned = warrantyInput.trim().toUpperCase();
    if (!cleaned) {
      setVerificationState(null);
      return;
    }

    let match = WARRANTY_BY_NUMBER.get(cleaned);
    if (!match) {
      const qrRecord = await getWarrantyByCodeAsync(cleaned);
      if (qrRecord) {
        match = {
          warrantyNumber: qrRecord.code,
          variantName: qrRecord.productName,
          ppfVariant: qrRecord.productName,
          productName: qrRecord.productName,
          batchNumber: qrRecord.batchNumber,
          status: qrRecord.status === 'registered' ? 'Registered' : 'Authorized (Unregistered)',
          warrantyDuration: `${qrRecord.defaultWarrantyYears || 8} Years`,
          vehicleInfo: qrRecord.registration?.vehicleInfo || 'Not yet installed on any vehicle',
          customerName: qrRecord.registration?.customerName || '—',
          installationDate: qrRecord.registration?.installationDate || '—',
        };
      }
    }
    if (match) {
      setVerificationState({
        found: true,
        query: cleaned,
        record: match
      });
    } else {
      setVerificationState({
        found: false,
        query: cleaned,
        record: null
      });
    }
  };

  if (!studio) {
    return (
      <div className="tk-warranty-gate">
        <StudioLoginCard
          title="Sign In Before Checking Warranty"
          subtitle="Enter your detailing studio name (or username) and password to set your active studio and unlock the TAKAMASU Warranty Verification Checker."
          buttonLabel="Login & Open Warranty Checker"
          onSuccess={() => setVerificationState(null)}
        />
      </div>
    );
  }

  return (
    <div className="tk-warranty-portal">
      <div className="xpel-synth-card tk-studio-session-bar">
        <div>
          <span className="tk-manufacturer-label">ACTIVE DETAILING STUDIO</span>
          <h2 style={{ margin: '4px 0 4px', fontSize: 22 }}>{studio.studioName}</h2>
          <p style={{ margin: 0, color: '#4a4a55', fontSize: 14 }}>
            Studio Code: <strong>{studio.studioCode}</strong> · Username: <strong>{studio.username}</strong> · {studio.location}
          </p>
        </div>
        <button
          type="button"
          className="xpel-btn-dark-outline"
          onClick={() => {
            setVerificationState(null);
            setWarrantyInput('');
            logoutStudio();
          }}
        >
          Switch Studio / Sign Out
        </button>
      </div>

      <div className="xpel-synth-grid-3 tk-warranty-tiers" aria-label="TAKAMASU Warranty Coverage by Film Variant">
        {variantCards.map((variant) => (
          <article key={variant.id} className="xpel-synth-card tk-warranty-tier-card">
            <span className="tk-manufacturer-label">{variant.finish}</span>
            <h3 style={{ margin: '6px 0 4px', fontSize: 19 }}>{variant.name}</h3>
            <div className="tk-warranty-years-badge">{variant.warrantyDuration} Warranty</div>
          </article>
        ))}
      </div>

      <section className="xpel-synth-card tk-warranty-checker-card" aria-labelledby="tk-warranty-checker-title">
        <span className="tk-manufacturer-label">MANUFACTURER WARRANTY REGISTRY</span>
        <h2 id="tk-warranty-checker-title" style={{ margin: '6px 0 8px', fontSize: 25 }}>
          Verify TAKAMASU Warranty Number
        </h2>
        <p style={{ margin: '0 0 18px', color: '#4a4a55', lineHeight: 1.6 }}>
          Enter the TAKAMASU warranty number below to confirm manufacturer authorization and studio issuance for{' '}
          <strong>{studio.studioName}</strong>.
        </p>

        <form onSubmit={handleVerify} className="tk-warranty-search-form">
          <input
            required
            type="text"
            name="warranty-number"
            value={warrantyInput}
            onChange={(e) => setWarrantyInput(e.target.value)}
            placeholder="Enter warranty number (e.g. TKM-75-0001, TKM-85-0001, TKM-CP-0001)"
            aria-label="TAKAMASU Warranty Number"
            className="xpel-light-input tk-warranty-input"
          />
          <button type="submit" className="xpel-btn-gold">
            Verify Warranty
          </button>
        </form>

        {verificationState?.found && (
          <div className="tk-warranty-result tk-warranty-result-valid" role="status" aria-live="polite">
            <div className="tk-warranty-result-badge">VERIFIED BY TAKAMASU MANUFACTURER</div>
            <p className="tk-warranty-result-message">
              This warranty number is verified that it is authorized by TAKAMASU manufacturer and it is issued to{' '}
              <strong>{studio.studioName}</strong>.
            </p>
            <dl className="tk-warranty-details-grid">
              <div>
                <dt>Warranty Number</dt>
                <dd>{verificationState.record.warrantyNumber}</dd>
              </div>
              <div>
                <dt>PPF Variant</dt>
                <dd>{verificationState.record.variantName}</dd>
              </div>
              <div>
                <dt>Warranty Duration</dt>
                <dd>{verificationState.record.warrantyDuration}</dd>
              </div>
              <div>
                <dt>Issued Detailing Studio</dt>
                <dd>{studio.studioName} ({studio.location})</dd>
              </div>
              <div>
                <dt>Manufacturer</dt>
                <dd>{verificationState.record.manufacturer}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{verificationState.record.status}</dd>
              </div>
            </dl>

            {verificationState.record.status === 'Registered' ? (
              <div style={{ marginTop: 16, padding: 14, background: '#ecfdf5', borderRadius: 10, border: '1px solid #a7f3d0', color: '#065f46', fontSize: 14 }}>
                <strong>✓ Registered / Installed:</strong> {verificationState.record.customerName} — {verificationState.record.vehicleInfo} (Installed: {verificationState.record.installationDate})
              </div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setRegError('');
                  setRegSuccess('');
                  setRegSubmitting(true);
                  try {
                    const years = parseInt(verificationState.record.warrantyDuration, 10) || 8;
                    const updated = await registerWarrantyAsync(verificationState.record.warrantyNumber, {
                      customerName: customerName.trim(),
                      customerEmail: customerEmail.trim(),
                      customerPhone: customerPhone.trim(),
                      vehicleInfo: vehicleInfo.trim(),
                      installationDate,
                      warrantyYears: years,
                      installerName: studio.studioName,
                      installerId: studio.studioCode,
                    });
                    await sendWarrantyConfirmationEmail({
                      toEmail: customerEmail.trim(),
                      customerName: customerName.trim(),
                      warrantyCode: updated.code,
                      productName: updated.productName,
                      vehicleInfo: vehicleInfo.trim(),
                      installationDate,
                      warrantyYears: years,
                      installerName: studio.studioName,
                    });
                    setVerificationState((prev) => ({
                      ...prev,
                      record: {
                        ...prev.record,
                        status: 'Registered',
                        customerName: updated.registration.customerName,
                        vehicleInfo: updated.registration.vehicleInfo,
                        installationDate: updated.registration.installationDate,
                      },
                    }));
                    setRegSuccess(
                      'Successfully submitted! Our company will verify it and send a confirmation email to both the customer and the installer.'
                    );
                  } catch (err) {
                    setRegError(err.message || 'Failed to register warranty.');
                  } finally {
                    setRegSubmitting(false);
                  }
                }}
                style={{ marginTop: 20, paddingTop: 18, borderTop: '1px solid #e2e8f0', display: 'grid', gap: 12 }}
              >
                <h3 style={{ margin: 0, fontSize: 17 }}>Register Customer &amp; Installation Details</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
                  <input required type="text" placeholder="Customer Full Name *" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="xpel-light-input" />
                  <input required type="email" placeholder="Customer Email *" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} className="xpel-light-input" />
                  <input type="tel" placeholder="Customer Phone" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} className="xpel-light-input" />
                  <input required type="text" placeholder="Vehicle / Application *" value={vehicleInfo} onChange={(e) => setVehicleInfo(e.target.value)} className="xpel-light-input" />
                  <input required type="date" value={installationDate} onChange={(e) => setInstallationDate(e.target.value)} className="xpel-light-input" />
                </div>
                {regError && <p style={{ margin: 0, color: '#b91c1c', fontSize: 14 }}>{regError}</p>}
                {regSuccess && <p style={{ margin: 0, color: '#047857', fontSize: 14, fontWeight: 600 }}>{regSuccess}</p>}
                <div>
                  <button type="submit" disabled={regSubmitting} className="xpel-btn-primary">
                    {regSubmitting ? 'Submitting...' : 'Submit Warranty Registration'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {verificationState && !verificationState.found && (
          <div className="tk-warranty-result tk-warranty-result-invalid" role="alert" aria-live="polite">
            <div className="tk-warranty-result-badge tk-warranty-result-badge-error">NOT FOUND / UNVERIFIED</div>
            <p className="tk-warranty-result-message">
              Warranty number <strong>{verificationState.query}</strong> does not match any authorized TAKAMASU
              manufacturer warranty record. Please check the code and try again.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
