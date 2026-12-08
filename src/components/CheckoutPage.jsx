import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { useCart } from '../context/CartContext';
import { formatJpy } from '../data/takamasuShopPricing';
import { updatePageMetadata } from '../pageMetadata';

const JAPAN_PREFECTURES = [
  'Tokyo',
  'Osaka',
  'Kanagawa',
  'Aichi',
  'Kyoto',
  'Fukuoka',
  'Hokkaido',
  'Hyogo',
  'Saitama',
  'Chiba',
  'Shizuoka',
  'Hiroshima',
  'Miyagi',
  'Nara',
  'Okinawa'
];

export function isValidJapanPhone(raw) {
  const cleaned = String(raw || '').trim().replace(/[\s\-()]/g, '');
  if (!cleaned) return false;
  if (cleaned.startsWith('+')) {
    return /^\+810?(?:[5789]0\d{8}|[1-9]\d{8})$/.test(cleaned);
  }
  return /^(?:0[5789]0\d{8}|0[1-9]\d{8})$/.test(cleaned);
}

export function isValidJapanPostal(raw) {
  return /^\d{3}-?\d{4}$/.test(String(raw || '').trim());
}

export default function CheckoutPage({ searchOpen, setSearchOpen }) {
  const { items, subtotal, updateQty, removeItem, clearCart } = useCart();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [prefecture, setPrefecture] = useState('Tokyo');
  const [addressLine, setAddressLine] = useState('');
  const [building, setBuilding] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    updatePageMetadata({
      title: 'Japan Checkout | TAKAMASU',
      description: 'Complete your TAKAMASU order for delivery in Japan.'
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const shippingFee = subtotal >= 10000 || subtotal === 0 ? 0 : 800;
  const grandTotal = subtotal + shippingFee;

  const validateForm = () => {
    const nextErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address for your order confirmation.';
    }
    if (!isValidJapanPhone(phone)) {
      nextErrors.phone =
        'Only Japanese phone numbers are accepted (e.g., 090-1234-5678, 03-1234-5678, or +81 90-1234-5678).';
    }
    if (!isValidJapanPostal(postalCode)) {
      nextErrors.postalCode = 'Please enter a valid 7-digit Japan postal code (e.g., 150-0001).';
    }
    if (!addressLine.trim()) {
      nextErrors.addressLine = 'Please enter your city, ward, and street address in Japan.';
    }
    if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\D/g, '');
      if (digits.length < 13 || digits.length > 19) {
        nextErrors.cardNumber = 'Please enter a valid card number.';
      }
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry.trim())) {
        nextErrors.cardExpiry = 'Use MM/YY format.';
      }
      if (!/^\d{3,4}$/.test(cardCvc.trim())) {
        nextErrors.cardCvc = 'Enter 3 or 4 digit CVC.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validateForm()) return;

    const orderNumber = `TKM-JP-${String(Math.floor(100000 + Math.random() * 900000))}`;
    setConfirmedOrder({
      orderNumber,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: `〒${postalCode.trim()} ${prefecture}, ${addressLine.trim()}${building.trim() ? `, ${building.trim()}` : ''}, Japan`,
      paymentMethod:
        paymentMethod === 'card'
          ? 'Credit / Debit Card'
          : paymentMethod === 'cod'
            ? 'Cash on Delivery (Japan)'
            : 'Bank Transfer (Furikomi)',
      total: formatJpy(grandTotal),
      itemCount: items.reduce((acc, item) => acc + item.qty, 0)
    });
    clearCart();
  };

  return (
    <div className="xpel-page-shell">
      <SiteHeader overlay={false} searchOpen={searchOpen} setSearchOpen={setSearchOpen} />

      <main id="main" className="xpel-synth-main">
        <section className="xpel-synth-hero">
          <div className="xpel-synth-wrap">
            <div className="xpel-synth-eyebrow">TAKAMASU DIRECT SHOP · JAPAN DELIVERY</div>
            <h1 className="xpel-synth-h1">Checkout</h1>
            <p className="xpel-synth-sub">
              We currently ship only in Japan. International shipping for other countries will be available soon.
            </p>
          </div>
        </section>

        <section className="xpel-synth-body">
          <div className="xpel-synth-wrap">
            <div className="tk-checkout-notice-banner" role="note">
              <strong>Shipping Availability Notice:</strong> We only ship within <strong>Japan</strong> at this time — shipping to other countries will be available soon. Only Japanese phone numbers and Japan delivery addresses are accepted at checkout.
            </div>

            {items.length === 0 && !confirmedOrder ? (
              <div className="xpel-synth-card" style={{ textAlign: 'center', padding: 40 }}>
                <h2 style={{ margin: '0 0 10px', fontSize: 24 }}>Your cart is empty</h2>
                <p style={{ margin: '0 0 18px', color: '#4a4a55' }}>
                  Add TAKAMASU care products, ceramic coatings, window tint, or installation tools to proceed to checkout.
                </p>
                <Link to="/shop" className="xpel-btn-gold">
                  Browse TAKAMASU Shop →
                </Link>
              </div>
            ) : (
              <div className="tk-checkout-grid">
                <form className="xpel-synth-card tk-checkout-form" onSubmit={handlePlaceOrder} noValidate>
                  <h2 style={{ margin: '0 0 6px', fontSize: 24 }}>Japan Delivery &amp; Contact Details</h2>
                  <p style={{ margin: '0 0 18px', color: '#4a4a55', fontSize: 14 }}>
                    Complete all required details below. You will receive an order confirmation email shortly after placing your order.
                  </p>

                  <div className="tk-checkout-fields-2">
                    <label className="tk-form-field">
                      Full Name *
                      <input
                        required
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Kenji Takahashi"
                        className="xpel-light-input"
                        style={{ width: '100%' }}
                      />
                      {errors.fullName && <span className="tk-field-error">{errors.fullName}</span>}
                    </label>

                    <label className="tk-form-field">
                      Email Address (for confirmation email) *
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. kenji@example.jp"
                        className="xpel-light-input"
                        style={{ width: '100%' }}
                      />
                      {errors.email && <span className="tk-field-error">{errors.email}</span>}
                    </label>
                  </div>

                  <div className="tk-checkout-fields-2">
                    <label className="tk-form-field">
                      Country / Region (Japan Only)
                      <input
                        type="text"
                        readOnly
                        value="Japan (日本) — Other countries coming soon"
                        className="xpel-light-input tk-readonly-input"
                        style={{ width: '100%' }}
                      />
                    </label>

                    <label className="tk-form-field">
                      Japan Phone Number Only *
                      <input
                        required
                        type="tel"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => {
                          const sanitized = e.target.value.replace(/[^0-9+\-\s()]/g, '');
                          setPhone(sanitized);
                          if (errors.phone && isValidJapanPhone(sanitized)) {
                            setErrors((prev) => ({ ...prev, phone: '' }));
                          }
                        }}
                        placeholder="e.g. 090-1234-5678 or +81 90-1234-5678"
                        className="xpel-light-input"
                        style={{ width: '100%' }}
                      />
                      <span style={{ fontSize: 12, color: '#5c5f6e' }}>
                        Accepts Japan mobile/landline only (070/080/090, 03/06, or +81).
                      </span>
                      {errors.phone && <span className="tk-field-error">{errors.phone}</span>}
                    </label>
                  </div>

                  <div className="tk-checkout-fields-2">
                    <label className="tk-form-field">
                      Japan Postal Code (〒) *
                      <input
                        required
                        type="text"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value.replace(/[^0-9-]/g, '').slice(0, 8))}
                        placeholder="e.g. 150-0001"
                        className="xpel-light-input"
                        style={{ width: '100%' }}
                      />
                      {errors.postalCode && <span className="tk-field-error">{errors.postalCode}</span>}
                    </label>

                    <label className="tk-form-field">
                      Prefecture *
                      <select
                        value={prefecture}
                        onChange={(e) => setPrefecture(e.target.value)}
                        className="xpel-light-input"
                        style={{ width: '100%' }}
                      >
                        {JAPAN_PREFECTURES.map((pref) => (
                          <option key={pref} value={pref}>{pref}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="tk-form-field">
                    City / Ward &amp; Street Address (Japan) *
                    <input
                      required
                      type="text"
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      placeholder="e.g. Shibuya-ku, Jingumae 1-2-3"
                      className="xpel-light-input"
                      style={{ width: '100%' }}
                    />
                    {errors.addressLine && <span className="tk-field-error">{errors.addressLine}</span>}
                  </label>

                  <label className="tk-form-field">
                    Building / Suite / Room (Optional)
                    <input
                      type="text"
                      value={building}
                      onChange={(e) => setBuilding(e.target.value)}
                      placeholder="e.g. Aoyama Studio Bldg 2F"
                      className="xpel-light-input"
                      style={{ width: '100%' }}
                    />
                  </label>

                  <div className="tk-checkout-payment-box">
                    <div className="tk-manufacturer-label">PAYMENT METHOD</div>
                    <div className="tk-checkout-payment-options">
                      <label className={`tk-payment-radio ${paymentMethod === 'card' ? 'active' : ''}`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="card"
                          checked={paymentMethod === 'card'}
                          onChange={() => setPaymentMethod('card')}
                        />
                        Credit / Debit Card
                      </label>
                      <label className={`tk-payment-radio ${paymentMethod === 'cod' ? 'active' : ''}`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="cod"
                          checked={paymentMethod === 'cod'}
                          onChange={() => setPaymentMethod('cod')}
                        />
                        Cash on Delivery (Japan)
                      </label>
                      <label className={`tk-payment-radio ${paymentMethod === 'furikomi' ? 'active' : ''}`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="furikomi"
                          checked={paymentMethod === 'furikomi'}
                          onChange={() => setPaymentMethod('furikomi')}
                        />
                        Bank Transfer (Furikomi)
                      </label>
                    </div>

                    {paymentMethod === 'card' && (
                      <div className="tk-checkout-card-fields">
                        <label className="tk-form-field">
                          Card Number *
                          <input
                            type="text"
                            inputMode="numeric"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value.replace(/[^0-9\s]/g, '').slice(0, 23))}
                            placeholder="1234 5678 9012 3456"
                            className="xpel-light-input"
                            style={{ width: '100%' }}
                          />
                          {errors.cardNumber && <span className="tk-field-error">{errors.cardNumber}</span>}
                        </label>
                        <div className="tk-checkout-fields-2">
                          <label className="tk-form-field">
                            Expiry (MM/YY) *
                            <input
                              type="text"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value.replace(/[^0-9/]/g, '').slice(0, 5))}
                              placeholder="08/29"
                              className="xpel-light-input"
                              style={{ width: '100%' }}
                            />
                            {errors.cardExpiry && <span className="tk-field-error">{errors.cardExpiry}</span>}
                          </label>
                          <label className="tk-form-field">
                            CVC *
                            <input
                              type="password"
                              inputMode="numeric"
                              value={cardCvc}
                              onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                              placeholder="123"
                              className="xpel-light-input"
                              style={{ width: '100%' }}
                            />
                            {errors.cardCvc && <span className="tk-field-error">{errors.cardCvc}</span>}
                          </label>
                        </div>
                      </div>
                    )}
                  </div>

                  <button type="submit" className="xpel-btn-gold" style={{ width: '100%', padding: '14px 20px', fontSize: 14 }}>
                    Complete Order ({formatJpy(grandTotal)})
                  </button>
                </form>

                <aside className="xpel-synth-card tk-checkout-summary">
                  <span className="tk-manufacturer-label">ORDER SUMMARY</span>
                  <h2 style={{ margin: '4px 0 16px', fontSize: 22 }}>Your Items ({items.reduce((a, b) => a + b.qty, 0)})</h2>

                  <div className="tk-checkout-items">
                    {items.map((item) => (
                      <div key={item.route} className="tk-checkout-item">
                        {item.image && (
                          <img src={item.image} alt={item.name} />
                        )}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 700, fontSize: 14 }}>{item.name}</div>
                          <div style={{ fontSize: 13, color: '#c8102e', fontWeight: 700, marginTop: 2 }}>
                            {item.price}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                            <button type="button" className="tk-qty-btn-light" onClick={() => updateQty(item.route, -1)}>-</button>
                            <span style={{ fontSize: 13, fontWeight: 600 }}>{item.qty}</span>
                            <button type="button" className="tk-qty-btn-light" onClick={() => updateQty(item.route, 1)}>+</button>
                            <button
                              type="button"
                              onClick={() => removeItem(item.route)}
                              style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#c8102e', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="tk-checkout-totals">
                    <div>
                      <span>Subtotal</span>
                      <span>{formatJpy(subtotal)}</span>
                    </div>
                    <div>
                      <span>Japan Domestic Shipping</span>
                      <span>{shippingFee === 0 ? 'FREE' : formatJpy(shippingFee)}</span>
                    </div>
                    <div className="tk-checkout-grand-total">
                      <span>Total (JPY)</span>
                      <span>{formatJpy(grandTotal)}</span>
                    </div>
                  </div>
                </aside>
              </div>
            )}
          </div>
        </section>
      </main>

      {confirmedOrder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tk-order-confirm-title"
          aria-describedby="tk-order-confirm-desc"
          className="tk-order-modal-backdrop"
        >
          <div className="tk-order-modal-card">
            <div className="tk-warranty-result-badge">ORDER CONFIRMED · JAPAN DELIVERY</div>
            <h2 id="tk-order-confirm-title" style={{ margin: '6px 0 10px', fontSize: 26 }}>
              Thank you, {confirmedOrder.fullName}!
            </h2>
            <p id="tk-order-confirm-desc" style={{ margin: '0 0 18px', color: '#373a46', fontSize: 15.5, lineHeight: 1.6 }}>
              Your order <strong>{confirmedOrder.orderNumber}</strong> is confirmed. You will receive a confirmation email shortly at{' '}
              <strong>{confirmedOrder.email}</strong>.
            </p>

            <dl className="tk-order-confirm-details">
              <div>
                <dt>Order Reference</dt>
                <dd>{confirmedOrder.orderNumber}</dd>
              </div>
              <div>
                <dt>Japan Phone</dt>
                <dd>{confirmedOrder.phone}</dd>
              </div>
              <div>
                <dt>Delivery Address</dt>
                <dd>{confirmedOrder.address}</dd>
              </div>
              <div>
                <dt>Payment &amp; Total</dt>
                <dd>{confirmedOrder.paymentMethod} · {confirmedOrder.total}</dd>
              </div>
            </dl>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
              <Link to="/shop" className="xpel-btn-gold" onClick={() => setConfirmedOrder(null)}>
                Continue Shopping
              </Link>
              <Link to="/" className="xpel-btn-dark-outline" onClick={() => setConfirmedOrder(null)}>
                Return Home
              </Link>
            </div>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
