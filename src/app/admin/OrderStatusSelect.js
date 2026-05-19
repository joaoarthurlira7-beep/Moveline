'use client';

import { useState, useTransition } from 'react';
import { updateOrderStatus } from '../actions/admin';

export default function OrderStatusSelect({ orderId, initialStatus }) {
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState(initialStatus);

  const handleChange = (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    
    startTransition(async () => {
      const result = await updateOrderStatus(orderId, newStatus);
      if (!result.success) {
        alert('Erro ao atualizar status: ' + result.error);
        setStatus(initialStatus); // revert on failure
      }
    });
  };

  const getStatusColor = (s) => {
    switch(s) {
      case 'PENDING': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'SHIPPED': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'DELIVERED': return 'bg-green-100 text-green-800 border-green-200';
      case 'CANCELLED': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="relative inline-block">
      <select 
        value={status} 
        onChange={handleChange}
        disabled={isPending}
        className={`appearance-none text-xs font-bold px-3 py-1.5 pr-8 rounded-full border outline-none cursor-pointer transition-colors ${getStatusColor(status)} ${isPending ? 'opacity-50 cursor-wait' : ''}`}
      >
        <option value="PENDING">PENDENTE</option>
        <option value="SHIPPED">ENVIADO</option>
        <option value="DELIVERED">ENTREGUE</option>
        <option value="CANCELLED">CANCELADO</option>
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-current opacity-60">
        <i className="fa-solid fa-chevron-down text-[10px]"></i>
      </div>
    </div>
  );
}
