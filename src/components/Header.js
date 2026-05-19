'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(false);
  const [openSupportSubmenu, setOpenSupportSubmenu] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);

  const handleLogoClick = () => {
    setLogoClicks((prev) => {
      const nextClicks = prev + 1;
      if (nextClicks === 3) {
        window.location.href = '/admin';
        return 0;
      }
      return nextClicks;
    });
    // Reset clicks after 1.2s of inactivity
    setTimeout(() => {
      setLogoClicks(0);
    }, 1200);
  };

  return (
    <>
      <header className="main-header">
        <div className="logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
          <svg height="40" viewBox="0 0 65 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: 'var(--primary-black)', display: 'block' }}>
            <path d="M 5 24 C 12 24, 14 12, 19 12 C 24 12, 26 22, 32 22 C 38 22, 40 12, 45 12 C 50 12, 52 24, 59 24" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="6" r="3" fill="currentColor" />
          </svg>
          <span className="logo-text">Ovelin</span>
        </div>

        <nav className="main-nav">
          <ul>
            <li><Link href="/">Início</Link></li>
            <li><Link href="/#sobre">Sobre nós</Link></li>
            <li><Link href="/#beneficios">Benefícios</Link></li>
            <li><Link href="/#produtos">Coleção</Link></li>
          </ul>
        </nav>

        <div className="header-actions">
          <Link href="/login" className="icon-link"><i className="fa-regular fa-user"></i></Link>
          <button className="icon-link"><i className="fa-solid fa-cart-shopping"></i></button>
          <button 
            className="icon-link" 
            aria-label="Menu" 
            onClick={() => setIsDrawerOpen(true)}
          >
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </header>

      {/* Drawer Overlay */}
      <div 
        className={`drawer-overlay ${isDrawerOpen ? 'active' : ''}`} 
        onClick={() => setIsDrawerOpen(false)}
      ></div>

      {/* Side Drawer */}
      <aside className={`side-drawer ${isDrawerOpen ? 'active' : ''}`}>
        <div className="drawer-header">
          <div className="drawer-logo">
            <svg height="30" viewBox="0 0 65 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: 'var(--accent-drawer)', display: 'block' }}>
              <path d="M 5 24 C 12 24, 14 12, 19 12 C 24 12, 26 22, 32 22 C 38 22, 40 12, 45 12 C 50 12, 52 24, 59 24" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="32" cy="6" r="3" fill="currentColor" />
            </svg>
            <span className="logo-text-drawer">Ovelin</span>
          </div>
          <button className="drawer-close" onClick={() => setIsDrawerOpen(false)}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <nav className="drawer-nav">
          <ul className="drawer-list">
            <li className="drawer-item">
              <Link href="/" className="drawer-link" onClick={() => setIsDrawerOpen(false)}>
                <i className="fa-solid fa-house drawer-icon"></i>
                <span className="text">Início</span>
              </Link>
            </li>
            <li className="drawer-item">
              <Link href="/profile" className="drawer-link" onClick={() => setIsDrawerOpen(false)}>
                <i className="fa-solid fa-box drawer-icon"></i>
                <span className="text">Meus Pedidos</span>
              </Link>
            </li>
            <li className={`drawer-item has-submenu ${openSubmenu ? 'active' : ''}`}>
              <button 
                className="drawer-link drawer-accordion-btn"
                onClick={() => setOpenSubmenu(!openSubmenu)}
              >
                <i className="fa-solid fa-tag drawer-icon"></i>
                <span className="text">Produtos</span>
                <i className="fa-solid fa-chevron-down accordion-arrow"></i>
              </button>
              <ul className="drawer-sub-list">
                <li><Link href="/#produtos" className="drawer-sub-link" onClick={() => setIsDrawerOpen(false)}>Calças</Link></li>
                <li><Link href="/#produtos" className="drawer-sub-link" onClick={() => setIsDrawerOpen(false)}>Shorts</Link></li>
                <li><Link href="/#produtos" className="drawer-sub-link" onClick={() => setIsDrawerOpen(false)}>Top</Link></li>
                <li><Link href="/#produtos" className="drawer-sub-link" onClick={() => setIsDrawerOpen(false)}>Conjuntos</Link></li>
                <li><Link href="/#produtos" className="drawer-sub-link" onClick={() => setIsDrawerOpen(false)}>Macacão</Link></li>
                <li><Link href="/#produtos" className="drawer-sub-link" onClick={() => setIsDrawerOpen(false)}>Blusa</Link></li>
              </ul>
            </li>
            <li className={`drawer-item has-submenu ${openSupportSubmenu ? 'active' : ''}`}>
              <button 
                className="drawer-link drawer-accordion-btn"
                onClick={() => setOpenSupportSubmenu(!openSupportSubmenu)}
              >
                <i className="fa-solid fa-headset drawer-icon"></i>
                <span className="text">Falar com Atendente</span>
                <i className="fa-solid fa-chevron-down accordion-arrow"></i>
              </button>
              <ul className="drawer-sub-list">
                <li>
                  <a href="https://wa.me/5551999998888" target="_blank" rel="noopener noreferrer" className="drawer-sub-link" onClick={() => setIsDrawerOpen(false)}>
                    <i className="fa-brands fa-whatsapp" style={{ color: '#25D366', marginRight: '8px' }}></i> WhatsApp
                  </a>
                </li>
                <li>
                  <a href="mailto:contato@ovelin.com.br" className="drawer-sub-link" onClick={() => setIsDrawerOpen(false)}>
                    <i className="fa-regular fa-envelope" style={{ color: '#C5A880', marginRight: '8px' }}></i> E-mail
                  </a>
                </li>
                <li>
                  <button 
                    className="drawer-sub-link" 
                    style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit' }}
                    onClick={() => {
                      setIsDrawerOpen(false);
                      if (window.toggleOvelinChat) {
                        window.toggleOvelinChat();
                      }
                    }}
                  >
                    <i className="fa-solid fa-comments" style={{ color: '#FF0080', marginRight: '8px' }}></i> Chat Online
                  </button>
                </li>
              </ul>
            </li>
            <li className="drawer-item">
              <Link href="/profile?tab=settings" className="drawer-link" onClick={() => setIsDrawerOpen(false)}>
                <i className="fa-solid fa-gear drawer-icon"></i>
                <span className="text">Configurações</span>
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
}
