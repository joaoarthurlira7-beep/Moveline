'use client';

import { useState } from 'react';

export default function ProfileTabs({ user, initialTab = 'orders' }) {
  const [activeTab, setActiveTab] = useState(initialTab);

  // Interactive tab button styles
  const getTabStyle = (tabId) => {
    const isActive = activeTab === tabId;
    return {
      flex: 1,
      padding: '20px 24px',
      fontSize: '0.95rem',
      fontWeight: 600,
      fontFamily: "'Poppins', sans-serif",
      textAlign: 'center',
      border: 'none',
      background: isActive ? '#fff' : '#F9F9F5',
      color: isActive ? '#1E0024' : '#777',
      borderBottom: isActive ? '3px solid #C5A880' : '1px solid rgba(0, 0, 0, 0.06)',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      outline: 'none',
    };
  };

  return (
    <div style={{
      background: '#fff',
      borderRadius: '24px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.04)',
      border: '1px solid rgba(0,0,0,0.05)',
      overflow: 'hidden',
      minHeight: '520px',
    }}>
      {/* Tab Navigation */}
      <div style={{ display: 'flex', width: '100%', flexWrap: 'wrap' }}>
        <button
          onClick={() => setActiveTab('orders')}
          style={getTabStyle('orders')}
        >
          <i className="fa-solid fa-box" style={{ color: activeTab === 'orders' ? '#C5A880' : '#aaa' }}></i>
          Meus Pedidos
        </button>
        <button
          onClick={() => setActiveTab('addresses')}
          style={getTabStyle('addresses')}
        >
          <i className="fa-solid fa-map-location-dot" style={{ color: activeTab === 'addresses' ? '#C5A880' : '#aaa' }}></i>
          Endereços Salvos
        </button>
        <button
          onClick={() => setActiveTab('wishlist')}
          style={getTabStyle('wishlist')}
        >
          <i className="fa-solid fa-heart" style={{ color: activeTab === 'wishlist' ? '#C5A880' : '#aaa' }}></i>
          Lista de Desejos
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          style={getTabStyle('settings')}
        >
          <i className="fa-solid fa-gear" style={{ color: activeTab === 'settings' ? '#C5A880' : '#aaa' }}></i>
          Configurações
        </button>
      </div>

      {/* Tab Content Area */}
      <div style={{ padding: '40px' }}>
        
        {/* TAB: MEUS PEDIDOS */}
        {activeTab === 'orders' && (
          <div>
            <h2 style={{
              fontFamily: "'Comfortaa', sans-serif",
              fontSize: '1.8rem',
              fontWeight: 700,
              color: '#1E0024',
              marginBottom: '28px',
              letterSpacing: '-0.5px'
            }}>
              Histórico de Pedidos
            </h2>
            
            {user.orders.length === 0 ? (
              <div style={{ textAlignment: 'center', padding: '60px 0', textAlign: 'center' }}>
                <div style={{
                  width: '96px',
                  height: '96px',
                  background: '#F9F9F5',
                  color: '#C5A880',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                  fontSize: '2.5rem',
                  border: '1px solid rgba(197, 168, 128, 0.2)',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.02)',
                }}>
                  <i className="fa-solid fa-box-open"></i>
                </div>
                <h3 style={{
                  fontFamily: "'Comfortaa', sans-serif",
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: '#1E0024',
                  marginBottom: '8px'
                }}>
                  Nenhum pedido encontrado
                </h3>
                <p style={{ color: '#777', fontSize: '0.95rem', maxWidth: '380px', margin: '0 auto 24px' }}>
                  Você ainda não realizou nenhuma compra na Ovelin. Nossas coleções exclusivas estão esperando por você!
                </p>
                <a
                  href="/#produtos"
                  style={{
                    padding: '12px 32px',
                    background: '#1E0024',
                    color: '#fff',
                    borderRadius: '30px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 8px 20px rgba(30,0,36,0.15)',
                    transition: 'all 0.3s ease',
                    border: '1px solid #1E0024',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.color = '#1E0024';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = '#1E0024';
                    e.target.style.color = '#fff';
                  }}
                >
                  Explorar Produtos
                </a>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {user.orders.map((order) => (
                  <div
                    key={order.id}
                    style={{
                      border: '1px solid rgba(0,0,0,0.06)',
                      borderRadius: '16px',
                      padding: '24px',
                      background: '#FDFDFB',
                      boxShadow: '0 5px 15px rgba(0,0,0,0.01)',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderBottom: '1px solid rgba(0,0,0,0.05)',
                      paddingBottom: '16px',
                      marginBottom: '16px',
                      gap: '16px',
                    }}>
                      <div>
                        <p style={{ fontSize: '0.82rem', color: '#888', margin: '0 0 4px' }}>
                          Pedido <span style={{ fontFamily: 'monospace', fontWeight: 600, color: '#1E0024' }}>#{order.id.split('-')[0].toUpperCase()}</span>
                        </p>
                        <p style={{ fontSize: '0.85rem', color: '#555', margin: 0 }}>
                          Data: <span style={{ fontWeight: 600, color: '#1E0024' }}>{new Date(order.createdAt).toLocaleDateString('pt-BR')}</span>
                        </p>
                      </div>
                      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                        <span style={{
                          padding: '4px 12px',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          borderRadius: '30px',
                          letterSpacing: '0.5px',
                          background: order.status === 'delivered' ? 'rgba(76, 175, 80, 0.12)' : 'rgba(244, 180, 26, 0.12)',
                          color: order.status === 'delivered' ? '#2e7d32' : '#b26a00',
                          border: order.status === 'delivered' ? '1px solid rgba(76,175,80,0.2)' : '1px solid rgba(244,180,26,0.2)',
                        }}>
                          {order.status === 'pending' ? 'Pendente' : order.status === 'delivered' ? 'Entregue' : order.status}
                        </span>
                        <p style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1E0024', margin: 0 }}>
                          R$ {parseFloat(order.total).toFixed(2).replace('.', ',')}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p style={{ fontSize: '0.88rem', fontWeight: 600, color: '#1E0024', marginBottom: '12px' }}>
                        Itens ({order.items.length}):
                      </p>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {order.items.map((item) => (
                          <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#555' }}>
                            <span>{item.quantity}x {item.productId.slice(0, 8)}...</span>
                            <span style={{ fontWeight: 600, color: '#1E0024' }}>R$ {parseFloat(item.unitPrice).toFixed(2).replace('.', ',')}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                      <button style={{
                        flex: 1,
                        padding: '10px 16px',
                        border: '1.5px solid rgba(0,0,0,0.1)',
                        background: '#fff',
                        borderRadius: '10px',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: '#555',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        outline: 'none',
                      }}>
                        <i className="fa-solid fa-file-invoice" style={{ marginRight: '6px' }}></i> Ver Recibo
                      </button>
                      <button style={{
                        flex: 1,
                        padding: '10px 16px',
                        background: 'rgba(197, 168, 128, 0.1)',
                        border: '1.5px solid rgba(197, 168, 128, 0.3)',
                        borderRadius: '10px',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: '#A3845B',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        outline: 'none',
                      }}>
                        <i className="fa-solid fa-truck-fast" style={{ marginRight: '6px' }}></i> Rastrear Pedido
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB: ENDEREÇOS */}
        {activeTab === 'addresses' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
              <h2 style={{
                fontFamily: "'Comfortaa', sans-serif",
                fontSize: '1.8rem',
                fontWeight: 700,
                color: '#1E0024',
                margin: 0,
                letterSpacing: '-0.5px'
              }}>
                Endereços Salvos
              </h2>
              <button style={{
                padding: '10px 20px',
                background: '#1E0024',
                color: '#fff',
                border: '1px solid #1E0024',
                fontSize: '0.85rem',
                fontWeight: 600,
                borderRadius: '30px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 6px 15px rgba(30,0,36,0.1)',
                transition: 'all 0.3s ease',
              }}>
                <i className="fa-solid fa-plus"></i> Novo Endereço
              </button>
            </div>
            
            {user.addresses.length === 0 ? (
              <p style={{ color: '#777', textAlign: 'center', padding: '40px 0', fontSize: '0.95rem' }}>Nenhum endereço cadastrado ainda.</p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {user.addresses.map((addr) => (
                  <div
                    key={addr.id}
                    style={{
                      border: '1px solid rgba(0,0,0,0.06)',
                      borderRadius: '16px',
                      padding: '20px',
                      position: 'relative',
                      background: '#FDFDFB',
                    }}
                  >
                    {addr.isDefault && (
                      <span style={{
                        position: 'absolute',
                        top: '16px',
                        right: '16px',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        background: '#C5A880',
                        color: '#1E0024',
                        padding: '3px 8px',
                        borderRadius: '4px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                      }}>
                        Padrão
                      </span>
                    )}
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#1E0024', margin: '0 0 6px' }}>
                      {addr.street}, {addr.number}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: '#666', lineHeight: '1.4', margin: '0 0 16px' }}>
                      {addr.neighborhood} - {addr.city}/{addr.state}<br/>CEP: {addr.zip}
                    </p>
                    <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem', fontWeight: 600 }}>
                      <button style={{ background: 'none', border: 'none', color: '#C5A880', cursor: 'pointer', padding: 0 }}>Editar</button>
                      <button style={{ background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', padding: 0 }} onMouseEnter={(e)=>e.target.style.color='#f44336'} onMouseLeave={(e)=>e.target.style.color='#aaa'}>Remover</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB: WISHLIST */}
        {activeTab === 'wishlist' && (
          <div>
            <h2 style={{
              fontFamily: "'Comfortaa', sans-serif",
              fontSize: '1.8rem',
              fontWeight: 700,
              color: '#1E0024',
              marginBottom: '28px',
              letterSpacing: '-0.5px'
            }}>
              Lista de Desejos
            </h2>
            {user.wishlist.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 0' }}>
                <div style={{
                  width: '96px',
                  height: '96px',
                  background: '#FDFBFB',
                  color: 'rgba(233, 30, 99, 0.15)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                  fontSize: '2.5rem',
                  border: '1px solid rgba(233, 30, 99, 0.1)',
                }}>
                  <i className="fa-regular fa-heart" style={{ color: '#e91e63' }}></i>
                </div>
                <h3 style={{
                  fontFamily: "'Comfortaa', sans-serif",
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: '#1E0024',
                  marginBottom: '8px'
                }}>
                  Sua lista de desejos está vazia
                </h3>
                <p style={{ color: '#777', fontSize: '0.95rem', maxWidth: '380px', margin: '0 auto 24px' }}>
                  Save seus conjuntos favoritos aqui para encontrá-los e comprá-los facilmente mais tarde.
                </p>
                <a
                  href="/#produtos"
                  style={{
                    padding: '12px 32px',
                    background: 'transparent',
                    color: '#1E0024',
                    borderRadius: '30px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.3s ease',
                    border: '1.5px solid #1E0024',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#1E0024';
                    e.target.style.color = '#fff';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.color = '#1E0024';
                  }}
                >
                  Explorar Roupas
                </a>
              </div>
            ) : (
              <p style={{ color: '#777', fontSize: '0.95rem' }}>Exibindo os {user.wishlist.length} itens salvos.</p>
            )}
          </div>
        )}

        {/* TAB: CONFIGURAÇÕES */}
        {activeTab === 'settings' && (
          <div>
            <h2 style={{
              fontFamily: "'Comfortaa', sans-serif",
              fontSize: '1.8rem',
              fontWeight: 700,
              color: '#1E0024',
              marginBottom: '28px',
              letterSpacing: '-0.5px'
            }}>
              Configurações da Conta
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              
              {/* Seção 1: Dados do Perfil */}
              <div style={{
                border: '1px solid rgba(0,0,0,0.06)',
                borderRadius: '16px',
                padding: '24px',
                background: '#FDFDFB'
              }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1E0024', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <i className="fa-regular fa-user" style={{ color: '#C5A880' }}></i> Dados do Perfil
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 600, color: '#666', display: 'block', marginBottom: '6px' }}>Nome Completo</label>
                    <input 
                      type="text" 
                      defaultValue={user.name} 
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', fontSize: '0.88rem', color: '#333', outline: 'none' }} 
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 600, color: '#666', display: 'block', marginBottom: '6px' }}>Endereço de E-mail</label>
                    <input 
                      type="email" 
                      defaultValue={user.email} 
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', fontSize: '0.88rem', color: '#333', outline: 'none' }} 
                    />
                  </div>
                </div>
                <button style={{
                  padding: '10px 20px',
                  background: '#1E0024',
                  color: '#fff',
                  border: 'none',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  borderRadius: '30px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 10px rgba(30,0,36,0.1)'
                }}>
                  Salvar Dados
                </button>
              </div>

              {/* Seção 2: Senha */}
              <div style={{
                border: '1px solid rgba(0,0,0,0.06)',
                borderRadius: '16px',
                padding: '24px',
                background: '#FDFDFB'
              }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1E0024', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <i className="fa-solid fa-key" style={{ color: '#C5A880' }}></i> Alterar Senha
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 600, color: '#666', display: 'block', marginBottom: '6px' }}>Senha Atual</label>
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', fontSize: '0.88rem', outline: 'none' }} 
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 600, color: '#666', display: 'block', marginBottom: '6px' }}>Nova Senha</label>
                    <input 
                      type="password" 
                      placeholder="Mínimo 8 caracteres" 
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', fontSize: '0.88rem', outline: 'none' }} 
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 600, color: '#666', display: 'block', marginBottom: '6px' }}>Confirmar Senha</label>
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', fontSize: '0.88rem', outline: 'none' }} 
                    />
                  </div>
                </div>
                <button style={{
                  padding: '10px 20px',
                  background: '#1E0024',
                  color: '#fff',
                  border: 'none',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  borderRadius: '30px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 10px rgba(30,0,36,0.1)'
                }}>
                  Alterar Senha
                </button>
              </div>

              {/* Seção 3: Vincular Redes Sociais */}
              <div style={{
                border: '1px solid rgba(0,0,0,0.06)',
                borderRadius: '16px',
                padding: '24px',
                background: '#FDFDFB'
              }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1E0024', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <i className="fa-solid fa-share-nodes" style={{ color: '#C5A880' }}></i> Integração de Contas
                </h3>
                <p style={{ fontSize: '0.82rem', color: '#888', marginBottom: '20px' }}>Vincule ou troque suas contas sociais conectadas para logins fáceis de demonstração.</p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifySelf: 'stretch', justifyContent: 'space-between', padding: '12px 16px', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <i className="fa-brands fa-google" style={{ fontSize: '1.25rem', color: '#DB4437' }}></i>
                      <div>
                        <p style={{ fontSize: '0.88rem', fontWeight: 600, color: '#1E0024', margin: 0 }}>Conta do Google</p>
                        <p style={{ fontSize: '0.75rem', color: '#888', margin: 0 }}>Vincule sua conta Google para login rápido</p>
                      </div>
                    </div>
                    <button style={{
                      padding: '6px 16px',
                      background: 'rgba(0,0,0,0.03)',
                      border: '1px solid rgba(0,0,0,0.1)',
                      color: '#555',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      borderRadius: '20px',
                      cursor: 'pointer'
                    }}>
                      Conectar
                    </button>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifySelf: 'stretch', justifyContent: 'space-between', padding: '12px 16px', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <i className="fa-brands fa-apple" style={{ fontSize: '1.4rem', color: '#000' }}></i>
                      <div>
                        <p style={{ fontSize: '0.88rem', fontWeight: 600, color: '#1E0024', margin: 0 }}>Apple ID</p>
                        <p style={{ fontSize: '0.75rem', color: '#888', margin: 0 }}>Conectado como {user.name.split(' ')[0]}</p>
                      </div>
                    </div>
                    <button style={{
                      padding: '6px 16px',
                      background: 'rgba(244, 67, 54, 0.08)',
                      border: '1px solid rgba(244, 67, 54, 0.2)',
                      color: '#f44336',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      borderRadius: '20px',
                      cursor: 'pointer'
                    }}>
                      Desconectar
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
