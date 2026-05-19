'use client';

import { useState } from 'react';

const DEMO_ITEMS = [
  {
    id: 1,
    name: 'Conjunto Ovelin Sport',
    variant: 'Top + Legging | Tamanho M',
    price: 289.90,
    qty: 1,
    badge: 'MAIS VENDIDO',
    image: null, // will render initials
    initials: 'OS',
    color: '#1E0024',
  },
  {
    id: 2,
    name: 'Short de Compressão',
    variant: 'Preto | Tamanho P',
    price: 149.90,
    qty: 2,
    badge: null,
    image: null,
    initials: 'SC',
    color: '#582f5b',
  },
  {
    id: 3,
    name: 'Top Fitness Ovelin',
    variant: 'Roxo Noite | Tamanho G',
    price: 119.90,
    qty: 1,
    badge: 'NOVO',
    image: null,
    initials: 'TF',
    color: '#FF0080',
  },
];

export default function CartDrawer({ isOpen, onClose }) {
  const [items, setItems] = useState(DEMO_ITEMS);

  const updateQty = (id, delta) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 299 ? 0 : 19.90;
  const total = subtotal + shipping;

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.45)',
          zIndex: 10000,
          backdropFilter: 'blur(2px)',
          animation: 'fadeIn 0.25s ease',
        }}
      />

      {/* Inject animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
        .cart-item-row:hover { background: rgba(30,0,36,0.03) !important; }
        .cart-qty-btn:hover { background: #1E0024 !important; color: #fff !important; }
        .cart-remove-btn:hover { color: #FF0080 !important; }
        .cart-checkout-btn:hover { opacity: 0.88 !important; transform: translateY(-1px); box-shadow: 0 8px 20px rgba(255,0,128,0.3) !important; }
      ` }} />

      {/* Drawer Panel */}
      <div style={{
        position: 'fixed',
        top: 0, right: 0, bottom: 0,
        width: '420px',
        maxWidth: '100vw',
        background: '#fff',
        zIndex: 10001,
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideInRight 0.32s cubic-bezier(0.16, 1, 0.3, 1)',
        boxShadow: '-20px 0 60px rgba(0,0,0,0.15)',
        fontFamily: "'Poppins', sans-serif",
      }}>

        {/* Header */}
        <div style={{
          padding: '24px 28px',
          borderBottom: '1px solid rgba(0,0,0,0.07)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #1E0024 0%, #2A0033 100%)',
          color: '#fff',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <i className="fa-solid fa-bag-shopping" style={{ fontSize: '1.1rem', color: '#C5A880' }} />
            <div>
              <h2 style={{ margin: 0, fontFamily: "'Comfortaa', sans-serif", fontSize: '1rem', fontWeight: 700, letterSpacing: '-0.3px' }}>
                Meu Carrinho
              </h2>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)' }}>
                {items.length} {items.length === 1 ? 'item' : 'itens'} adicionados
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.1)', border: 'none',
              color: '#fff', width: '36px', height: '36px',
              borderRadius: '50%', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1rem', transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        {/* Free Shipping Banner */}
        {shipping > 0 && (
          <div style={{
            padding: '10px 28px',
            background: 'linear-gradient(90deg, #f9f3ff, #fff0fa)',
            borderBottom: '1px solid rgba(255,0,128,0.08)',
            fontSize: '0.78rem',
            color: '#582f5b',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <i className="fa-solid fa-truck" style={{ color: '#FF0080' }} />
            Faltam <strong style={{ color: '#FF0080' }}>R$ {(299 - subtotal).toFixed(2).replace('.', ',')}</strong> para frete grátis!
          </div>
        )}
        {shipping === 0 && (
          <div style={{
            padding: '10px 28px',
            background: 'linear-gradient(90deg, #e8fff2, #f0fff6)',
            borderBottom: '1px solid rgba(37,211,102,0.15)',
            fontSize: '0.78rem',
            color: '#1a7a3f',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <i className="fa-solid fa-circle-check" style={{ color: '#25D366' }} />
            Parabéns! Você ganhou <strong>frete grátis</strong> neste pedido.
          </div>
        )}

        {/* Items List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 0' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 28px', color: '#aaa' }}>
              <i className="fa-solid fa-bag-shopping" style={{ fontSize: '2.5rem', marginBottom: '16px', display: 'block', color: '#ddd' }} />
              <p style={{ margin: 0, fontSize: '0.9rem' }}>Seu carrinho está vazio.</p>
              <a href="/#produtos" onClick={onClose} style={{ display: 'inline-block', marginTop: '16px', color: '#FF0080', fontWeight: 600, fontSize: '0.85rem', textDecoration: 'none' }}>
                Ver Coleção →
              </a>
            </div>
          ) : (
            items.map(item => (
              <div
                key={item.id}
                className="cart-item-row"
                style={{
                  display: 'flex',
                  gap: '16px',
                  padding: '16px 28px',
                  borderBottom: '1px solid rgba(0,0,0,0.05)',
                  transition: 'background 0.15s',
                  alignItems: 'flex-start',
                }}
              >
                {/* Product Image / Initials */}
                <div style={{
                  width: '72px', height: '72px',
                  borderRadius: '14px',
                  background: `linear-gradient(135deg, ${item.color}22, ${item.color}44)`,
                  border: `1.5px solid ${item.color}33`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Comfortaa', sans-serif",
                  fontWeight: 700, fontSize: '1.1rem',
                  color: item.color,
                  flexShrink: 0,
                  position: 'relative',
                }}>
                  {item.initials}
                  {item.badge && (
                    <span style={{
                      position: 'absolute', top: '-8px', right: '-8px',
                      background: item.badge === 'NOVO' ? '#FF0080' : '#C5A880',
                      color: '#fff', fontSize: '0.55rem', fontWeight: 700,
                      padding: '2px 6px', borderRadius: '6px',
                      letterSpacing: '0.5px',
                    }}>
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: '0 0 3px', fontWeight: 600, fontSize: '0.88rem', color: '#1a1a1a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.name}
                  </p>
                  <p style={{ margin: '0 0 10px', fontSize: '0.74rem', color: '#888' }}>
                    {item.variant}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {/* Qty Controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button
                        className="cart-qty-btn"
                        onClick={() => updateQty(item.id, -1)}
                        style={{
                          width: '28px', height: '28px', borderRadius: '8px',
                          border: '1.5px solid #e0e0e0', background: '#f5f5f5',
                          cursor: 'pointer', fontSize: '1rem', color: '#555',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          transition: 'all 0.15s', fontWeight: 700,
                        }}
                      >−</button>
                      <span style={{ fontWeight: 600, fontSize: '0.9rem', minWidth: '18px', textAlign: 'center', color: '#1a1a1a' }}>
                        {item.qty}
                      </span>
                      <button
                        className="cart-qty-btn"
                        onClick={() => updateQty(item.id, 1)}
                        style={{
                          width: '28px', height: '28px', borderRadius: '8px',
                          border: '1.5px solid #e0e0e0', background: '#f5f5f5',
                          cursor: 'pointer', fontSize: '1rem', color: '#555',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          transition: 'all 0.15s', fontWeight: 700,
                        }}
                      >+</button>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#1E0024' }}>
                        R$ {(item.price * item.qty).toFixed(2).replace('.', ',')}
                      </span>
                      <button
                        className="cart-remove-btn"
                        onClick={() => removeItem(item.id)}
                        style={{
                          background: 'none', border: 'none',
                          cursor: 'pointer', color: '#ccc',
                          fontSize: '0.85rem', transition: 'color 0.15s',
                          padding: '2px',
                        }}
                      >
                        <i className="fa-solid fa-trash-can" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && (
          <div style={{
            padding: '20px 28px',
            borderTop: '1px solid rgba(0,0,0,0.07)',
            background: '#fafafa',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.83rem', color: '#666' }}>
              <span>Subtotal</span>
              <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '0.83rem', color: '#666' }}>
              <span>Frete</span>
              <span style={{ color: shipping === 0 ? '#25D366' : '#666', fontWeight: shipping === 0 ? 600 : 400 }}>
                {shipping === 0 ? 'Grátis 🎉' : `R$ ${shipping.toFixed(2).replace('.', ',')}`}
              </span>
            </div>
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              paddingTop: '12px', borderTop: '1px solid rgba(0,0,0,0.07)',
              marginBottom: '20px',
            }}>
              <span style={{ fontWeight: 700, fontSize: '1rem', color: '#1a1a1a' }}>Total</span>
              <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#1E0024' }}>
                R$ {total.toFixed(2).replace('.', ',')}
              </span>
            </div>

            <button
              className="cart-checkout-btn"
              style={{
                width: '100%', padding: '15px',
                background: 'linear-gradient(90deg, #582f5b, #FF0080)',
                color: '#fff', border: 'none', borderRadius: '50px',
                fontSize: '0.88rem', fontWeight: 700, letterSpacing: '1.5px',
                textTransform: 'uppercase', cursor: 'pointer',
                transition: 'all 0.25s ease',
                boxShadow: '0 4px 14px rgba(255,0,128,0.2)',
              }}
            >
              <i className="fa-solid fa-lock" style={{ marginRight: '8px', fontSize: '0.8rem' }} />
              Finalizar Compra
            </button>

            <p style={{ textAlign: 'center', marginTop: '12px', fontSize: '0.73rem', color: '#aaa', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              <i className="fa-solid fa-shield-halved" style={{ color: '#C5A880' }} />
              Pagamento 100% seguro e criptografado
            </p>
          </div>
        )}
      </div>
    </>
  );
}
