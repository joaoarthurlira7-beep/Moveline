import { getServerSession } from 'next-auth';
import { authOptions } from '../api/auth/[...nextauth]/route';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function AdminLayout({ children }) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/login');
  }

  const sidebarStyle = {
    width: '240px',
    background: '#2A0033',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    flexShrink: 0,
    boxShadow: '4px 0 20px rgba(0,0,0,0.3)',
    position: 'fixed',
    top: 0,
    left: 0,
    zIndex: 100,
    fontFamily: 'var(--font-poppins), Poppins, sans-serif',
  };

  const logoAreaStyle = {
    padding: '24px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
  };

  const navStyle = {
    flex: 1,
    padding: '20px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    overflowY: 'auto',
  };

  const navLinkBase = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    borderRadius: '12px',
    color: 'rgba(255,255,255,0.65)',
    textDecoration: 'none',
    fontSize: '0.88rem',
    fontWeight: '500',
    transition: 'all 0.2s',
  };

  const navLinkActive = {
    ...navLinkBase,
    background: '#FF0080',
    color: '#fff',
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f7f5f9', fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}>

      {/* Sidebar */}
      <aside style={sidebarStyle}>
        {/* Logo */}
        <div style={logoAreaStyle}>
          <svg height="28" viewBox="0 0 65 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#FF0080' }}>
            <path d="M 5 24 C 12 24, 14 12, 19 12 C 24 12, 26 22, 32 22 C 38 22, 40 12, 45 12 C 50 12, 52 24, 59 24"
              stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="6" r="3" fill="currentColor" />
          </svg>
          <span style={{ fontFamily: 'var(--font-comfortaa), Comfortaa, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#fff', letterSpacing: '-0.5px' }}>
            Ovelin Admin
          </span>
        </div>

        {/* Nav */}
        <nav style={navStyle}>
          <Link href="/admin" style={navLinkActive}>
            <i className="fa-solid fa-chart-pie" style={{ width: '16px' }}></i> Dashboard
          </Link>
          <Link href="/admin#pedidos" style={navLinkBase}>
            <i className="fa-solid fa-box" style={{ width: '16px' }}></i> Pedidos
          </Link>
          <Link href="/admin/products" style={navLinkBase}>
            <i className="fa-solid fa-tags" style={{ width: '16px' }}></i> Produtos
          </Link>
          <Link href="/admin/users" style={navLinkBase}>
            <i className="fa-solid fa-users" style={{ width: '16px' }}></i> Clientes
          </Link>
        </nav>

        {/* Footer da Sidebar */}
        <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <Link href="/" style={{ ...navLinkBase, color: 'rgba(255,255,255,0.4)', fontSize: '0.82rem' }}>
            <i className="fa-solid fa-arrow-left" style={{ width: '16px' }}></i> Voltar à Loja
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div style={{ marginLeft: '240px', flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

        {/* Top Bar */}
        <header style={{
          background: '#fff',
          padding: '16px 32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #ede8f0',
          position: 'sticky',
          top: 0,
          zIndex: 50,
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        }}>
          <h1 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#1a1a2e', margin: 0 }}>
            Painel de Controle
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#999', fontSize: '1.1rem', position: 'relative' }}>
              <i className="fa-solid fa-bell"></i>
              <span style={{
                position: 'absolute', top: '-4px', right: '-4px',
                background: '#FF0080', width: '9px', height: '9px',
                borderRadius: '50%', border: '2px solid #fff',
                display: 'block',
              }}></span>
            </button>
            <div style={{
              width: '38px', height: '38px', borderRadius: '50%',
              background: '#2A0033', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: '0.95rem',
            }}>
              {session.user.name?.[0]?.toUpperCase() || 'A'}
            </div>
            <span style={{ fontSize: '0.82rem', color: '#666' }}>{session.user.name}</span>
          </div>
        </header>

        {/* Page Content */}
        <main style={{ padding: '32px', flex: 1 }}>
          {children}
        </main>
      </div>

    </div>
  );
}
