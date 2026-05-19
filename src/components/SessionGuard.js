'use client';

import { useEffect } from 'react';
import { signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';

export default function SessionGuard() {
  const pathname = usePathname();

  useEffect(() => {
    // Ignorar verificação na página de login ou em rotas da API
    if (pathname === '/login' || pathname.startsWith('/api/')) {
      return;
    }

    const checkSession = async () => {
      try {
        const res = await fetch('/api/auth/session');
        const session = await res.json();

        // Se existe uma sessão ativa no servidor (via cookie), mas a flag no sessionStorage sumiu
        if (session && Object.keys(session).length > 0) {
          const isSessionActive = sessionStorage.getItem('session_active');
          
          if (!isSessionActive) {
            // O usuário fechou a aba/navegador e retornou.
            // Forçamos o logout e redirecionamos para a tela de login.
            await signOut({ redirect: true, callbackUrl: '/login' });
          }
        }
      } catch (err) {
        console.error('Erro ao verificar sessão do navegador:', err);
      }
    };

    checkSession();
  }, [pathname]);

  return null;
}
