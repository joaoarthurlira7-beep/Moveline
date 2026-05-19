'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (isLogin) {
      const res = await signIn('credentials', {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        setError('E-mail ou senha incorretos.');
        setLoading(false);
      } else {
        sessionStorage.setItem('session_active', 'true');
        router.push('/profile');
      }
    } else {
      try {
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password }),
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message || 'Erro ao criar conta');
        }

        await signIn('credentials', { redirect: false, email, password });
        sessionStorage.setItem('session_active', 'true');
        router.push('/profile');
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--accent)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-poppins), Poppins, sans-serif',
      padding: '20px',
    }}>
      {/* Card Flutuante */}
      <div style={{
        display: 'flex',
        width: '100%',
        maxWidth: '900px',
        minHeight: '520px',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 30px 80px rgba(0,0,0,0.18)',
      }}>

        {/* LADO ESQUERDO — Logo da Marca */}
        <div style={{
          flex: '1',
          background: 'linear-gradient(145deg, #1a1f2e 0%, #0d1117 60%, #1a0020 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '50px 40px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Glow de fundo */}
          <div style={{
            position: 'absolute',
            top: '-20%', left: '-20%',
            width: '140%', height: '60%',
            background: 'radial-gradient(ellipse, rgba(255,0,128,0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute',
            bottom: '-20%', right: '-20%',
            width: '100%', height: '60%',
            background: 'radial-gradient(ellipse, rgba(90,0,110,0.3) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          {/* Logo SVG */}
          <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
              <svg height="52" viewBox="0 0 65 30" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ color: '#E2E2D2', display: 'block' }}>
                <path d="M 5 24 C 12 24, 14 12, 19 12 C 24 12, 26 22, 32 22 C 38 22, 40 12, 45 12 C 50 12, 52 24, 59 24"
                  stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="32" cy="6" r="4" fill="currentColor" />
              </svg>
              <span style={{
                fontFamily: 'var(--font-comfortaa), Comfortaa, sans-serif',
                fontSize: '2.6rem',
                fontWeight: '700',
                color: '#E2E2D2',
                letterSpacing: '-1px',
              }}>ovelin.</span>
            </div>

            <p style={{
              color: 'rgba(226,226,210,0.55)',
              fontSize: '0.85rem',
              letterSpacing: '0.5px',
              marginTop: '12px',
              lineHeight: '1.7',
            }}>
              Moda fitness premium.<br />Design que potencializa seu movimento.
            </p>

            {/* Divisor decorativo */}
            <div style={{
              width: '50px',
              height: '2px',
              background: '#FF0080',
              margin: '28px auto 0',
              borderRadius: '2px',
            }} />
          </div>
        </div>

        {/* LADO DIREITO — Formulário */}
        <div style={{
          flex: '1',
          background: '#fff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '52px 48px',
        }}>
          {/* Ícone de usuário */}
          <div style={{
            width: '72px', height: '72px',
            borderRadius: '50%',
            background: '#f3f3f3',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: '16px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
          }}>
            <i className="fa-regular fa-user" style={{ fontSize: '1.7rem', color: '#582f5b' }}></i>
          </div>

          <h2 style={{
            fontFamily: 'var(--font-comfortaa), Comfortaa, sans-serif',
            fontSize: '1rem',
            fontWeight: '600',
            color: '#555',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            marginBottom: '28px',
          }}>
            {isLogin ? 'Entrar na Conta' : 'Criar Conta'}
          </h2>

          {error && (
            <div style={{
              background: '#fff0f0', color: '#c0392b',
              padding: '10px 16px', borderRadius: '8px',
              fontSize: '0.82rem', marginBottom: '16px',
              width: '100%', textAlign: 'center',
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            {!isLogin && (
              <div style={{ position: 'relative', marginBottom: '14px' }}>
                <input
                  type="text" required value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="NOME COMPLETO"
                  style={inputStyle}
                />
                <i className="fa-regular fa-user" style={iconStyle}></i>
              </div>
            )}

            <div style={{ position: 'relative', marginBottom: '14px' }}>
              <input
                type="email" required value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-MAIL"
                style={inputStyle}
              />
              <i className="fa-regular fa-envelope" style={iconStyle}></i>
            </div>

            <div style={{ position: 'relative', marginBottom: '14px' }}>
              <input
                type="password" required value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="SENHA"
                style={inputStyle}
              />
              <i className="fa-solid fa-lock" style={iconStyle}></i>
            </div>

            {isLogin && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px', fontSize: '0.78rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#777', cursor: 'pointer' }}>
                  <input type="checkbox" style={{ accentColor: '#582f5b' }} />
                  Lembrar-me
                </label>
                <a href="#" style={{ color: '#582f5b', textDecoration: 'none', fontWeight: '500' }}>Esqueceu a senha?</a>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '14px',
                background: 'linear-gradient(90deg, #582f5b, #FF0080)',
                color: '#fff',
                border: 'none',
                borderRadius: '50px',
                fontSize: '0.85rem',
                fontWeight: '700',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1,
                transition: 'all 0.3s ease',
                marginBottom: '20px',
              }}
            >
              {loading
                ? '...'
                : isLogin ? 'Entrar' : 'Cadastrar'}
            </button>
          </form>

          {/* Toggle */}
          <p style={{ fontSize: '0.78rem', color: '#aaa', textAlign: 'center' }}>
            {isLogin ? 'Não tem conta?' : 'Já tem conta?'}{' '}
            <button
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
              style={{ color: '#FF0080', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '0.78rem' }}
            >
              {isLogin ? 'Cadastre-se' : 'Faça login'}
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '13px 42px 13px 16px',
  background: '#f4f4f4',
  border: '1.5px solid transparent',
  borderRadius: '10px',
  fontSize: '0.78rem',
  letterSpacing: '1px',
  color: '#333',
  outline: 'none',
  boxSizing: 'border-box',
  fontFamily: 'inherit',
  transition: 'border-color 0.2s',
};

const iconStyle = {
  position: 'absolute',
  right: '14px',
  top: '50%',
  transform: 'translateY(-50%)',
  color: '#aaa',
  fontSize: '0.9rem',
  pointerEvents: 'none',
};
