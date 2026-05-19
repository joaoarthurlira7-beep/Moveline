'use client';

import { useState } from 'react';
import Link from 'next/link';

const S = {
  page: { minHeight: '100vh', background: 'linear-gradient(135deg, #0d0012 0%, #1a0020 50%, #0a0010 100%)', fontFamily: "'Poppins', sans-serif", position: 'relative', overflow: 'hidden' },
  blob1: { position: 'fixed', top: '-20%', left: '-10%', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,0,128,0.08) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 },
  blob2: { position: 'fixed', bottom: '-20%', right: '-10%', width: '700px', height: '700px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(90,0,110,0.15) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 },
  header: { position: 'relative', zIndex: 10, padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.06)', backdropFilter: 'blur(20px)', background: 'rgba(13,0,18,0.6)' },
  logoText: { fontFamily: "'Comfortaa', sans-serif", fontSize: '1.4rem', fontWeight: 700, color: '#E2E2D2', letterSpacing: '-0.5px' },
  secure: { fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', gap: '6px' },
  main: { position: 'relative', zIndex: 10, maxWidth: '1100px', margin: '0 auto', padding: '48px 24px', display: 'grid', gridTemplateColumns: '1fr 380px', gap: '32px' },
  card: { background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px', padding: '40px', color: '#E2E2D2' },
  sideCard: { background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px', padding: '28px', color: '#E2E2D2', position: 'sticky', top: '24px' },
  cardTitle: { fontFamily: "'Comfortaa', sans-serif", fontSize: '1.4rem', fontWeight: 700, color: '#fff', marginBottom: '28px', display: 'flex', alignItems: 'center', gap: '12px' },
  input: { width: '100%', padding: '14px 18px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', fontSize: '0.88rem', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit', transition: 'border-color 0.2s, background 0.2s' },
  row2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' },
  row3: { display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '14px', marginBottom: '14px' },
  row22: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' },
  mb14: { marginBottom: '14px' },
  btnPrimary: { width: '100%', padding: '16px', background: 'linear-gradient(90deg, #582f5b, #FF0080)', color: '#fff', border: 'none', borderRadius: '50px', fontSize: '0.9rem', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', cursor: 'pointer', marginTop: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', boxShadow: '0 8px 30px rgba(255,0,128,0.25)', transition: 'all 0.25s' },
  backBtn: { background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: '0.82rem', fontFamily: 'inherit', transition: 'color 0.2s' },
  payBadge: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '14px', marginBottom: '24px' },
  divider: { height: '1px', background: 'rgba(255,255,255,0.07)', margin: '20px 0' },
  totalRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' },
  label: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)' },
  val: { fontSize: '0.88rem', color: 'rgba(255,255,255,0.75)' },
};

/* Step Indicator */
function Steps({ current }) {
  const steps = ['Entrega', 'Pagamento', 'Confirmação'];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0', marginBottom: '36px' }}>
      {steps.map((label, i) => {
        const idx = i + 1;
        const done = current > idx;
        const active = current === idx;
        return (
          <div key={label} style={{ display: 'flex', alignItems: 'center', flex: i < 2 ? '1' : 'none' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: done ? '#FF0080' : active ? 'linear-gradient(135deg,#582f5b,#FF0080)' : 'rgba(255,255,255,0.08)',
                border: active ? 'none' : done ? 'none' : '1px solid rgba(255,255,255,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: done ? '0.85rem' : '0.82rem', fontWeight: 700,
                color: done || active ? '#fff' : 'rgba(255,255,255,0.3)',
                boxShadow: active ? '0 0 20px rgba(255,0,128,0.4)' : 'none',
                transition: 'all 0.3s',
              }}>
                {done ? <i className="fa-solid fa-check" style={{ fontSize: '0.75rem' }} /> : idx}
              </div>
              <span style={{ fontSize: '0.7rem', fontWeight: 600, color: active ? '#FF0080' : done ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.25)', letterSpacing: '0.5px', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                {label}
              </span>
            </div>
            {i < 2 && (
              <div style={{ flex: 1, height: '1px', background: done ? '#FF0080' : 'rgba(255,255,255,0.1)', margin: '0 10px', marginBottom: '22px', transition: 'background 0.4s' }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

/* Styled Input */
function Input({ placeholder, required, type = 'text', style = {} }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      required={required}
      type={type}
      placeholder={placeholder}
      style={{
        ...S.input,
        borderColor: focused ? '#FF0080' : 'rgba(255,255,255,0.1)',
        background: focused ? 'rgba(255,0,128,0.06)' : 'rgba(255,255,255,0.05)',
        ...style,
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [hoverBtn, setHoverBtn] = useState(false);

  const simulatePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => { setIsProcessing(false); setStep(3); }, 2600);
  };

  return (
    <div style={S.page}>
      <div style={S.blob1} /><div style={S.blob2} />

      {/* inject keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@700&family=Poppins:wght@300;400;500;600;700&display=swap');
        ::placeholder { color: rgba(255,255,255,0.28) !important; }
        @keyframes pulse { 0%,100%{box-shadow:0 0 0 0 rgba(255,0,128,0.4)} 50%{box-shadow:0 0 0 14px rgba(255,0,128,0)} }
        @keyframes successPop { 0%{transform:scale(0.5);opacity:0} 70%{transform:scale(1.1)} 100%{transform:scale(1);opacity:1} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        .checkout-container-card { animation: fadeUp 0.4s ease; }
      ` }} />

      {/* Header */}
      <header style={S.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <svg height="34" viewBox="0 0 65 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#E2E2D2' }}>
            <path d="M 5 24 C 12 24, 14 12, 19 12 C 24 12, 26 22, 32 22 C 38 22, 40 12, 45 12 C 50 12, 52 24, 59 24" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="6" r="3" fill="currentColor" />
          </svg>
          <span style={S.logoText}>ovelin.</span>
        </div>
        <div style={S.secure}>
          <i className="fa-solid fa-lock" style={{ color: '#25D366', fontSize: '0.75rem' }} />
          Checkout 100% Seguro
          <i className="fa-solid fa-shield-halved" style={{ color: '#C5A880', fontSize: '0.75rem' }} />
        </div>
      </header>

      {/* Main */}
      <main style={S.main}>
        {/* Left */}
        <div>
          <Steps current={step} />

          {/* Step 1 — Endereço */}
          {step === 1 && (
            <div style={S.card} className="checkout-container-card">
              <h2 style={S.cardTitle}>
                <span style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'linear-gradient(135deg,#582f5b,#FF0080)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>
                  <i className="fa-solid fa-location-dot" style={{ color: '#fff' }} />
                </span>
                Endereço de Entrega
              </h2>
              <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                <div style={S.row2}><Input required placeholder="CEP" /><Input required placeholder="Estado (UF)" /></div>
                <div style={S.mb14}><Input required placeholder="Rua / Avenida" /></div>
                <div style={S.row3}><Input required placeholder="Número" /><Input placeholder="Complemento (opcional)" /></div>
                <div style={S.mb14}><Input required placeholder="Cidade" /></div>
                <button
                  type="submit"
                  style={{ ...S.btnPrimary, ...(hoverBtn ? { opacity: 0.88, transform: 'translateY(-2px)' } : {}) }}
                  onMouseEnter={() => setHoverBtn(true)}
                  onMouseLeave={() => setHoverBtn(false)}
                >
                  <i className="fa-solid fa-arrow-right" />
                  Ir para Pagamento
                </button>
              </form>
            </div>
          )}

          {/* Step 2 — Pagamento */}
          {step === 2 && (
            <div style={S.card} className="checkout-container-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
                <h2 style={{ ...S.cardTitle, marginBottom: 0 }}>
                  <span style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'linear-gradient(135deg,#582f5b,#FF0080)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i className="fa-solid fa-credit-card" style={{ color: '#fff', fontSize: '1rem' }} />
                  </span>
                  Pagamento
                </h2>
                <button style={S.backBtn} onClick={() => setStep(1)} onMouseEnter={e => e.currentTarget.style.color = '#FF0080'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}>
                  ← Voltar
                </button>
              </div>

              {/* Payment icons */}
              <div style={S.payBadge}>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  <i className="fa-brands fa-cc-visa" style={{ fontSize: '2rem', color: '#4A90E2' }} />
                  <i className="fa-brands fa-cc-mastercard" style={{ fontSize: '2rem', color: '#EB7C2B' }} />
                  <i className="fa-brands fa-pix" style={{ fontSize: '2rem', color: '#32BCAD' }} />
                  <i className="fa-brands fa-cc-amex" style={{ fontSize: '2rem', color: '#2D7CC1' }} />
                </div>
                <span style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '4px 10px', color: 'rgba(255,255,255,0.45)' }}>
                  Powered by Stripe
                </span>
              </div>

              <form onSubmit={simulatePayment}>
                <div style={S.mb14}><Input required placeholder="Número do Cartão (•••• •••• •••• ••••)" /></div>
                <div style={S.mb14}><Input required placeholder="Nome Impresso no Cartão" /></div>
                <div style={S.row22}>
                  <Input required placeholder="Validade MM/AA" />
                  <Input required placeholder="CVC" />
                </div>
                <button
                  type="submit"
                  disabled={isProcessing}
                  style={{ ...S.btnPrimary, opacity: isProcessing ? 0.75 : 1, cursor: isProcessing ? 'not-allowed' : 'pointer', animation: isProcessing ? 'pulse 1.4s infinite' : 'none' }}
                >
                  {isProcessing
                    ? <><i className="fa-solid fa-circle-notch fa-spin" /> Processando Pagamento...</>
                    : <><i className="fa-solid fa-lock" /> Finalizar — R$ 237,41</>
                  }
                </button>
                <p style={{ textAlign: 'center', marginTop: '14px', fontSize: '0.73rem', color: 'rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <i className="fa-solid fa-shield-halved" style={{ color: '#C5A880' }} />
                  Seus dados são criptografados com SSL 256-bit
                </p>
              </form>
            </div>
          )}

          {/* Step 3 — Sucesso */}
          {step === 3 && (
            <div style={{ ...S.card, textAlign: 'center', padding: '64px 40px' }} className="checkout-container-card">
              <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg, #25D366, #128C7E)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px', fontSize: '2.4rem', color: '#fff', animation: 'successPop 0.6s cubic-bezier(0.16,1,0.3,1)', boxShadow: '0 0 40px rgba(37,211,102,0.3)' }}>
                <i className="fa-solid fa-check" />
              </div>
              <div style={{ display: 'inline-block', background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.2)', borderRadius: '50px', padding: '4px 16px', fontSize: '0.72rem', fontWeight: 600, color: '#25D366', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '20px' }}>
                Pagamento Aprovado ✓
              </div>
              <h2 style={{ fontFamily: "'Comfortaa', sans-serif", fontSize: '2rem', fontWeight: 700, color: '#fff', marginBottom: '12px' }}>
                Pedido Confirmado!
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginBottom: '8px', fontSize: '0.9rem' }}>
                Seu pedido <strong style={{ color: '#FF0080' }}>#OVL9948</strong> foi confirmado com sucesso.
              </p>
              <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.82rem', marginBottom: '36px' }}>
                Um e-mail de confirmação foi enviado para o seu endereço cadastrado.
              </p>
              <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link href="/profile" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(90deg,#582f5b,#FF0080)', color: '#fff', padding: '14px 32px', borderRadius: '50px', fontWeight: 700, fontSize: '0.88rem', letterSpacing: '1px', textDecoration: 'none', boxShadow: '0 8px 24px rgba(255,0,128,0.25)' }}>
                  <i className="fa-solid fa-box" /> Acompanhar Pedido
                </Link>
                <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.7)', padding: '14px 32px', borderRadius: '50px', fontWeight: 600, fontSize: '0.88rem', border: '1px solid rgba(255,255,255,0.1)', textDecoration: 'none' }}>
                  <i className="fa-solid fa-house" /> Voltar à Loja
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Right — Order Summary */}
        <div>
          <div style={S.sideCard}>
            <h3 style={{ fontFamily: "'Comfortaa', sans-serif", fontWeight: 700, fontSize: '1rem', color: '#fff', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <i className="fa-solid fa-bag-shopping" style={{ color: '#C5A880' }} />
              Resumo do Pedido
            </h3>

            {/* Product */}
            <div style={{ display: 'flex', gap: '14px', marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ width: '72px', height: '84px', borderRadius: '12px', overflow: 'hidden', flexShrink: 0, border: '1px solid rgba(255,255,255,0.08)' }}>
                <img src="/assets/images/products/conjunto-lilas.jpeg" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Conjunto Lilás" />
              </div>
              <div>
                <p style={{ fontWeight: 600, fontSize: '0.85rem', color: '#E2E2D2', margin: '0 0 4px', lineHeight: 1.4 }}>Conjunto Lilás — Drop Night Calls</p>
                <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', margin: '0 0 8px' }}>Tamanho: M · Qtd: 1</p>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', color: '#FF0080', margin: 0 }}>R$ 237,41</p>
              </div>
            </div>

            {/* Promo code */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              <input placeholder="Cupom de desconto" style={{ ...S.input, flex: 1, fontSize: '0.8rem', padding: '11px 14px' }} />
              <button style={{ padding: '11px 16px', background: 'rgba(255,0,128,0.15)', border: '1px solid rgba(255,0,128,0.3)', borderRadius: '12px', color: '#FF0080', cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem', fontFamily: 'inherit', whiteSpace: 'nowrap' }}>Aplicar</button>
            </div>

            {/* Totals */}
            <div style={S.divider} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
              <div style={S.totalRow}><span style={S.label}>Subtotal</span><span style={S.val}>R$ 237,41</span></div>
              <div style={S.totalRow}><span style={S.label}>Frete Expresso</span><span style={{ fontSize: '0.88rem', color: '#25D366', fontWeight: 600 }}>Grátis 🎉</span></div>
            </div>
            <div style={S.divider} />
            <div style={{ ...S.totalRow, marginTop: '16px' }}>
              <span style={{ fontWeight: 700, fontSize: '1rem', color: '#fff' }}>Total</span>
              <span style={{ fontWeight: 700, fontSize: '1.2rem', color: '#fff' }}>R$ 237,41</span>
            </div>

            {/* Trust badges */}
            <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
              {[['fa-lock', 'SSL Seguro'], ['fa-rotate-left', '7 dias de troca'], ['fa-truck', 'Entrega rápida']].map(([icon, label]) => (
                <div key={label} style={{ textAlign: 'center' }}>
                  <i className={`fa-solid ${icon}`} style={{ color: '#C5A880', fontSize: '1rem', display: 'block', marginBottom: '4px' }} />
                  <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.3)', lineHeight: 1.3, display: 'block' }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
