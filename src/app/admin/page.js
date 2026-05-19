import { PrismaClient } from '@prisma/client';
import OrderStatusSelect from './OrderStatusSelect';

const prisma = new PrismaClient();

const S = {
  card: {
    background: '#fff',
    borderRadius: '16px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    border: '1px solid #ede8f0',
    padding: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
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

const statusColors = {
  PENDING:   { bg: '#fff7e6', color: '#c77a00' },
  SHIPPED:   { bg: '#e6f0ff', color: '#1a5ccf' },
  DELIVERED: { bg: '#e8f9ec', color: '#1a7c35' },
  CANCELLED: { bg: '#ffeaea', color: '#c0392b' },
};
const statusLabels = { PENDING: 'Pendente', SHIPPED: 'Enviado', DELIVERED: 'Entregue', CANCELLED: 'Cancelado' };

export default async function AdminDashboard() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { name: true, email: true } },
      items: { include: { product: true } }
    }
  });

  const totalRevenue = orders.reduce((acc, o) => acc + parseFloat(o.total || 0), 0);
  const pendingOrders = orders.filter(o => o.status === 'PENDING').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        <div style={S.card}>
          <div style={S.iconBox('#fff0f7', '#FF0080')}>
            <i className="fa-solid fa-money-bill-wave"></i>
          </div>
          <div>
            <p style={S.statLabel}>Receita Total</p>
            <p style={S.statValue}>R$ {totalRevenue.toFixed(2).replace('.', ',')}</p>
          </div>
        </div>

        <div style={S.card}>
          <div style={S.iconBox('#f3ebff', '#7b2da5')}>
            <i className="fa-solid fa-box-open"></i>
          </div>
          <div>
            <p style={S.statLabel}>Total de Pedidos</p>
            <p style={S.statValue}>{orders.length}</p>
          </div>
        </div>

        <div style={S.card}>
          <div style={S.iconBox('#fff5e6', '#e07a00')}>
            <i className="fa-solid fa-clock"></i>
          </div>
          <div>
            <p style={S.statLabel}>Pendentes de Envio</p>
            <p style={S.statValue}>{pendingOrders}</p>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div id="pedidos" style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #ede8f0', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #ede8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#faf8fc' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e', margin: 0 }}>Últimos Pedidos</h2>
          <button style={{ background: 'none', border: 'none', color: '#FF0080', fontWeight: 600, cursor: 'pointer', fontSize: '0.82rem' }}>
            Ver Todos
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={S.table}>
            <thead>
              <tr>
                <th style={S.th}>Pedido</th>
                <th style={S.th}>Cliente</th>
                <th style={S.th}>Data</th>
                <th style={S.th}>Total</th>
                <th style={S.th}>Status</th>
                <th style={{ ...S.th, textAlign: 'right' }}>Ação</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ ...S.td, textAlign: 'center', padding: '48px', color: '#aaa' }}>
                    <i className="fa-solid fa-inbox" style={{ fontSize: '2rem', display: 'block', marginBottom: '12px', color: '#ddd' }}></i>
                    Nenhum pedido recebido ainda.
                  </td>
                </tr>
              ) : (
                orders.map((order) => {
                  const sc = statusColors[order.status] || { bg: '#f5f5f5', color: '#555' };
                  return (
                    <tr key={order.id} style={{ transition: 'background 0.15s' }}>
                      <td style={S.td}>
                        <span style={{ fontWeight: 700, color: '#2A0033', fontFamily: 'monospace' }}>
                          #{order.id.substring(0, 8).toUpperCase()}
                        </span>
                      </td>
                      <td style={S.td}>
                        <div style={{ fontWeight: 600, color: '#333' }}>{order.user.name}</div>
                        <div style={{ fontSize: '0.75rem', color: '#aaa', marginTop: '2px' }}>{order.user.email}</div>
                      </td>
                      <td style={S.td}>
                        {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                      </td>
                      <td style={{ ...S.td, fontWeight: 700, color: '#2A0033' }}>
                        R$ {parseFloat(order.total || 0).toFixed(2).replace('.', ',')}
                      </td>
                      <td style={S.td}>
                        <OrderStatusSelect orderId={order.id} initialStatus={order.status} />
                      </td>
                      <td style={{ ...S.td, textAlign: 'right' }}>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#bbb', fontSize: '1rem' }}>
                          <i className="fa-solid fa-eye"></i>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
