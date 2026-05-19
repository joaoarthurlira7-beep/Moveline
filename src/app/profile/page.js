import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { PrismaClient } from "@prisma/client";
import ProfileTabs from "./ProfileTabs";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const prisma = new PrismaClient();

export default async function ProfilePage({ searchParams }) {
  const session = await getServerSession(authOptions);
  const tab = searchParams?.tab || 'orders';

  if (!session) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      orders: {
        include: { items: true },
        orderBy: { createdAt: 'desc' }
      },
      addresses: true,
      wishlist: true,
    }
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <>
      <Header />
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #F5F5ED 0%, #E2E2D2 100%)',
        paddingTop: '130px',
        paddingBottom: '80px',
        fontFamily: "'Poppins', sans-serif",
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>

          {/* Luxury Profile Header */}
          <div style={{
            background: 'linear-gradient(135deg, #1E0024 0%, #2A0033 100%)',
            borderRadius: '24px',
            boxShadow: '0 15px 35px rgba(30, 0, 36, 0.15)',
            padding: '40px',
            marginBottom: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
            border: '1px solid rgba(197, 168, 128, 0.2)',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Subtle premium background glow */}
            <div style={{
              position: 'absolute',
              top: '-50%',
              right: '-20%',
              width: '300px',
              height: '300px',
              background: 'radial-gradient(circle, rgba(197, 168, 128, 0.15) 0%, transparent 70%)',
              pointerEvents: 'none'
            }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
              {/* Luxury Avatar */}
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #C5A880 0%, #A3845B 100%)',
                color: '#1E0024',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.2rem',
                fontFamily: "'Comfortaa', sans-serif",
                fontWeight: 700,
                boxShadow: '0 8px 20px rgba(197, 168, 128, 0.25)',
                border: '2px solid #fff',
                flexShrink: 0,
              }}>
                {user.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <h1 style={{
                  fontFamily: "'Comfortaa', sans-serif",
                  fontSize: '1.8rem',
                  fontWeight: 700,
                  color: '#fff',
                  margin: '0 0 6px',
                  letterSpacing: '-0.5px',
                }}>
                  Olá, {user.name}
                </h1>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.65)',
                  fontSize: '0.92rem',
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <i className="fa-regular fa-envelope" style={{ color: '#C5A880' }}></i> {user.email}
                </p>
              </div>
            </div>

            <a
              href="/api/auth/signout"
              className="profile-logout-btn"
            >
              <i className="fa-solid fa-arrow-right-from-bracket"></i> Sair da Conta
            </a>
          </div>

          {/* Interactive Tabs */}
          <ProfileTabs user={user} initialTab={tab} />

        </div>
      </div>
      <Footer />
    </>
  );
}

