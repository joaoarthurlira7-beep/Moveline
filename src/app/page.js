import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import IntroSections from '../components/IntroSections';
import OutroSections from '../components/OutroSections';
import ClientAnimations from '../components/ClientAnimations';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();


export default async function Home() {
  const allProducts = await prisma.product.findMany({
    orderBy: { id: 'asc' },
  });

  const nightCallsProducts = allProducts.slice(0, 4);
  const butterflyProducts = allProducts.slice(4, 8);

  return (
    <>
      <Header />
      <ClientAnimations />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-subtitle anim-el" data-hero="true" data-delay="0">
            <i className="fa-solid fa-crown"></i> LOJA PREMIUM
          </div>
          <h1 className="anim-el" data-hero="true" data-delay="120">Redefina Seu Movimento.<br/><em>Transforme</em> Seu Estilo.</h1>
          <p className="hero-desc anim-el" data-hero="true" data-delay="240">
            Descubra a experiência premium da Ovelin, onde o design encontra a performance. Roupas exclusivas projetadas para potencializar seu movimento.
          </p>
          <div className="hero-buttons anim-el" data-hero="true" data-delay="360">
            <Link href="#produtos" className="btn-primary">Ver Produtos</Link>
            <Link href="/login" className="btn-outline">Entrar na Conta</Link>
          </div>
        </div>

        <div className="hero-image">
          <video autoPlay loop muted playsInline>
            <source src="/assets/videos/hero.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      {/* Intro Sections (Stats, Differentials, About, Methodology) */}
      <IntroSections />

      {/* Product Section 1: DROP NIGHT CALLS */}
      <section className="product-section" id="produtos">
        <div className="section-header">
          <h2>DROP NIGHT CALLS</h2>
          <a href="#" className="see-all">Ver todos</a>
        </div>
        
        <div className="product-grid">
          {nightCallsProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image-container">
                <img src={product.imageUrl} alt={product.name} />
                <Link href="/checkout" className="add-to-cart-btn flex items-center justify-center">
                  <i className="fa-solid fa-cart-plus"></i>
                </Link>
              </div>
              {product.badge && <div className="product-badge">{product.badge}</div>}
              <div className="product-rating">
                <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
              </div>
              <div className="product-category">IT'S LIT</div>
              <h3 className="product-name">{product.name}</h3>
              <div className="product-price">R$ {parseFloat(product.price).toFixed(2).replace('.', ',')} <span>no Pix</span></div>
            </div>
          ))}
        </div>
      </section>

      {/* Product Section 2: COLEÇÃO BUTTERFLY */}
      <section className="product-section" style={{ paddingTop: '20px' }}>
        <div className="section-header">
          <h2>COLEÇÃO BUTTERFLY</h2>
          <a href="#" className="see-all">Ver todos</a>
          <div className="section-nav-btns">
            <button className="nav-btn"><i className="fa-solid fa-chevron-left"></i></button>
            <button className="nav-btn"><i className="fa-solid fa-chevron-right"></i></button>
          </div>
        </div>
        
        <div className="product-grid">
          {butterflyProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image-container">
                <img src={product.imageUrl} alt={product.name} />
                <Link href="/checkout" className="add-to-cart-btn flex items-center justify-center">
                  <i className="fa-solid fa-cart-plus"></i>
                </Link>
              </div>
              {product.badge && <div className="product-badge">{product.badge}</div>}
              <div className="product-rating">
                <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
              </div>
              <div className="product-category">IT'S LIT</div>
              <h3 className="product-name">{product.name}</h3>
              <div className="product-price">R$ {parseFloat(product.price).toFixed(2).replace('.', ',')} <span>no Pix</span></div>
            </div>
          ))}
        </div>
        <div className="carousel-dots">
          <span className="dot active"></span>
          <span className="dot"></span>
        </div>
      </section>

      {/* Outro Sections (Team, FAQ) */}
      <OutroSections />

      <Footer />
    </>
  );
}


