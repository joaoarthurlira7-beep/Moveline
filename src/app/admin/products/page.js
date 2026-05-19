import { PrismaClient } from '@prisma/client';
import Link from 'next/link';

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

export default async function AdminProducts() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' },
    include: { category: true }
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}>
      
      {/* Header Summary Cards and Add Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div style={S.card}>
          <div style={S.iconBox('#ebf9ff', '#00b0ff')}>
            <i className="fa-solid fa-tags"></i>
          </div>
          <div>
            <p style={S.statLabel}>Total de Produtos</p>
            <p style={S.statValue}>{products.length}</p>
          </div>
        </div>

        <button style={{
          background: 'linear-gradient(135deg, #FF0080 0%, #d6006c 100%)',
          color: '#fff',
          border: 'none',
          padding: '12px 24px',
          borderRadius: '30px',
          fontWeight: 600,
          fontSize: '0.85rem',
          cursor: 'pointer',
          boxShadow: '0 4px 15px rgba(255, 0, 128, 0.2)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'all 0.3s'
        }}>
          <i className="fa-solid fa-plus"></i> Novo Produto
        </button>
      </div>

      {/* Products Table */}
      <div style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #ede8f0', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #ede8f0', background: '#faf8fc' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e', margin: 0 }}>Gerenciamento de Produtos</h2>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={S.table}>
            <thead>
              <tr>
                <th style={S.th}>Foto</th>
                <th style={S.th}>Nome do Produto</th>
                <th style={S.th}>Categoria</th>
                <th style={S.th}>Preço</th>
                <th style={S.th}>Badge</th>
                <th style={{ ...S.th, textAlign: 'right' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ ...S.td, textAlign: 'center', padding: '48px', color: '#aaa' }}>
                    <i className="fa-solid fa-tags" style={{ fontSize: '2rem', display: 'block', marginBottom: '12px', color: '#ddd' }}></i>
                    Nenhum produto cadastrado.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} style={{ transition: 'background 0.15s' }}>
                    <td style={S.td}>
                      <img 
                        src={product.imageUrl} 
                        alt={product.name} 
                        style={{ width: '40px', height: '52px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #eee' }} 
                      />
                    </td>
                    <td style={S.td}>
                      <div style={{ fontWeight: 600, color: '#2A0033' }}>{product.name}</div>
                      <div style={{ fontSize: '0.72rem', color: '#aaa', marginTop: '2px', fontFamily: 'monospace' }}>{product.slug}</div>
                    </td>
                    <td style={S.td}>
                      <span style={{ background: '#f5efff', color: '#7b2da5', padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600 }}>
                        {product.category?.name || 'Conjuntos'}
                      </span>
                    </td>
                    <td style={{ ...S.td, fontWeight: 700, color: '#2A0033' }}>
                      R$ {parseFloat(product.price || 0).toFixed(2).replace('.', ',')}
                    </td>
                    <td style={S.td}>
                      {product.badge ? (
                        <span style={{ background: '#fff0f7', color: '#FF0080', padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600 }}>
                          {product.badge}
                        </span>
                      ) : (
                        <span style={{ color: '#ccc', fontSize: '0.75rem' }}>Nenhum</span>
                      )}
                    </td>
                    <td style={{ ...S.td, textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '10px' }}>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#bbb', fontSize: '0.95rem' }} title="Editar">
                          <i className="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#e07a00', fontSize: '0.95rem' }} title="Excluir">
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </div>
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
