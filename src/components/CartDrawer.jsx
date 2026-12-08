import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatJpy } from '../data/takamasuShopPricing';

export default function CartDrawer() {
  const { items, count, subtotal, hasUnpricedItems, cartOpen, setCartOpen, updateQty, removeItem, clearCart } = useCart();

  if (!cartOpen) return null;

  return (
    <div className="xpel-az-backdrop" role="presentation" onClick={() => setCartOpen(false)}>
      <aside
        className="xpel-az-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="takamasu-cart-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="xpel-az-drawer-header">
          <div>
            <h2 id="takamasu-cart-title" className="xpel-az-drawer-title">TAKAMASU Cart ({count})</h2>
            <div style={{ fontSize: 12, color: '#aaa', marginTop: 2 }}>
              Care, tools &amp; non-PPF TAKAMASU products
            </div>
          </div>
          <button type="button" className="xpel-az-close-btn" aria-label="Close cart" onClick={() => setCartOpen(false)}>
            Close
          </button>
        </div>

        <div className="tk-cart-japan-notice" role="note">
          <strong>Japan Shipping Only:</strong> We currently ship only in Japan. International shipping for other countries will be available soon.
        </div>

        <div className="xpel-az-list">
          {items.length === 0 ? (
            <div style={{ padding: '40px 16px', textAlign: 'center', color: '#9e9e9e' }}>
              <p style={{ marginBottom: 14 }}>Explore TAKAMASU care products, tools, and coatings to get started.</p>
              <Link
                to="/shop/c/care-detailing"
                className="xpel-btn-gold"
                onClick={() => setCartOpen(false)}
              >
                Browse Care &amp; Detailing
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.route} className="xpel-cart-row">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: 56, height: 56, objectFit: 'contain', background: '#fff', borderRadius: 8, padding: 4 }}
                  />
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Link
                    to={item.route}
                    onClick={() => setCartOpen(false)}
                    style={{ color: '#fff', fontWeight: 600, fontSize: 13, textDecoration: 'none', display: 'block' }}
                  >
                    {item.name}
                  </Link>
                  {/\d/.test(String(item.price ?? '')) && (
                    <div style={{ color: '#e51f2b', fontSize: 13, fontWeight: 700, marginTop: 3 }}>
                      {item.price}
                    </div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                    <button type="button" className="xpel-qty-btn" onClick={() => updateQty(item.route, -1)} aria-label={`Decrease quantity of ${item.name}`}>-</button>
                    <span style={{ fontSize: 13 }}>{item.qty}</span>
                    <button type="button" className="xpel-qty-btn" onClick={() => updateQty(item.route, 1)} aria-label={`Increase quantity of ${item.name}`}>+</button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.route)}
                      style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#ff6b6b', fontSize: 12, cursor: 'pointer' }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.12)', background: '#18181b' }}>
            {!hasUnpricedItems && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 15, fontWeight: 700 }}>
                <span>Subtotal (Japan)</span>
                <span style={{ color: '#e51f2b' }}>{formatJpy(subtotal)}</span>
              </div>
            )}
            <div style={{ display: 'grid', gap: 8 }}>
              <Link
                to="/checkout"
                className="xpel-btn-gold"
                style={{ width: '100%', textAlign: 'center', boxSizing: 'border-box' }}
                onClick={() => setCartOpen(false)}
              >
                Proceed to Japan Checkout →
              </Link>
              <div style={{ display: 'flex', gap: 8 }}>
                <Link
                  to="/shop"
                  className="xpel-btn-outline"
                  style={{ flex: 1, textAlign: 'center', fontSize: 12, padding: '8px 10px' }}
                  onClick={() => setCartOpen(false)}
                >
                  Continue Shopping
                </Link>
                <button
                  type="button"
                  className="xpel-az-close-btn"
                  onClick={() => {
                    clearCart();
                  }}
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
