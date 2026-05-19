import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const S = {
  card: {
    background: '#fff',
    borderRadius: '16px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    border: '1px solid #ede8f0',
    padding: '20px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    width: '280px',
  },
  iconBox: (bg, color) => ({
    width: '52px', height: '52px', borderRadius: '50%',
    background: bg, color: color,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '1.3rem', flexShrink: 0,
  }),
  statLabel: { fontSize: '0.78rem', color: '#888', fontWeight: 500, marginBottom: '4px' },
  statValue: { fontSize: '1.6rem', fontWeight: 700, color: '#1a1a2e', lineHeight: 1 },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' },
  th: { padding: '14px 20px', fontWeight: 600, color: '#888', textAlign: 'left', background: '#faf8fc', borderBottom: '1px solid #ede8f0', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.5px' },
  td: { padding: '14px 20px', color: '#333', borderBottom: '1px solid #f2eef5', verticalAlign: 'middle' },
};

export default async function AdminUsers() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}>
      
      {/* Header Summary Card */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div style={S.card}>
          <div style={S.iconBox('#f5efff', '#7b2da5')}>
            <i className="fa-solid fa-users"></i>
          </div>
          <div>
            <p style={S.statLabel}>Clientes Cadastrados</p>
            <p style={S.statValue}>{users.length}</p>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #ede8f0', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #ede8f0', background: '#faf8fc' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e', margin: 0 }}>Gerenciamento de Clientes</h2>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={S.table}>
            <thead>
              <tr>
                <th style={S.th}>Avatar</th>
                <th style={S.th}>Nome do Cliente</th>
                <th style={S.th}>E-mail</th>
                <th style={S.th}>Cargo</th>
                <th style={S.th}>Cadastrado Em</th>
                <th style={{ ...S.th, textAlign: 'right' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ ...S.td, textAlign: 'center', padding: '48px', color: '#aaa' }}>
                    <i className="fa-solid fa-users" style={{ fontSize: '2rem', display: 'block', marginBottom: '12px', color: '#ddd' }}></i>
                    Nenhum cliente cadastrado ainda.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} style={{ transition: 'background 0.15s' }}>
                    <td style={S.td}>
                      <div style={{
                        width: '36px', height: '36px', borderRadius: '50%',
                        background: '#2A0033', color: '#fff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 700, fontSize: '0.85rem'
                      }}>
                        {user.name?.[0]?.toUpperCase() || 'U'}
                      </div>
                    </td>
                    <td style={S.td}>
                      <div style={{ fontWeight: 600, color: '#2A0033' }}>{user.name}</div>
                    </td>
                    <td style={S.td}>
                      <div style={{ color: '#555' }}>{user.email}</div>
                    </td>
                    <td style={S.td}>
                      <span style={{ 
                        background: user.role === 'ADMIN' ? '#fff0f7' : '#ebf9ff', 
                        color: user.role === 'ADMIN' ? '#FF0080' : '#00b0ff', 
                        padding: '4px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600 
                      }}>
                        {user.role === 'ADMIN' ? 'Administrador' : 'Cliente'}
                      </span>
                    </td>
                    <td style={S.td}>
                      {new Date(user.createdAt).toLocaleDateString('pt-BR')}
                    </td>
                    <td style={{ ...S.td, textAlign: 'right' }}>
                      <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#bbb', fontSize: '0.95rem' }} title="Visualizar Detalhes">
                        <i className="fa-solid fa-eye"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
