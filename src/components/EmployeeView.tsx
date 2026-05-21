import { Product, InventoryItem, OrderTicket, OrderStatus } from '../types';
import { ChefHat, CheckSquare, Flame, CheckCircle, Clock } from 'lucide-react';

interface EmployeeViewProps {
  products: Product[];
  inventory: InventoryItem[];
  tickets: OrderTicket[];
  onUpdateTicketStatus: (ticketId: string, status: OrderStatus) => void;
  onUpdateStock: (productId: string, newStock: number) => void;
}

export default function EmployeeView({
  products,
  inventory,
  tickets,
  onUpdateTicketStatus,
  onUpdateStock
}: EmployeeViewProps) {
  
  // Only show tickets that are not fully archive-cleared (active ones)
  const activeTickets = tickets.filter(t => t.status !== 'entregado');
  const pastTickets = tickets.filter(t => t.status === 'entregado');

  // Find products that are out of stock (Employee should know what they cannot cook!)
  const outOfStockItems = inventory.filter(item => item.stock === 0);

  return (
    <div className="space-y-6">
      
      {/* Visual Header */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5 relative z-10 text-center md:text-left flex-col md:flex-row">
          <span className="text-4xl p-3 bg-neutral-800 rounded-2xl block">👨‍🍳</span>
          <div>
            <h2 className="text-2xl font-sans font-black text-white uppercase tracking-tight">
              Área de Cocina y Plancha
            </h2>
            <p className="text-neutral-400 text-xs mt-1">
              Despacha las comandas en tiempo real. Modifica el estado del platillo de "pendiente" a "preparando" y luego a "entregado".
            </p>
          </div>
        </div>

        <div className="flex gap-4 relative z-10">
          <div className="px-4 py-2.5 bg-neutral-950 rounded-2xl text-center border border-neutral-800 shrink-0">
            <span className="block font-mono text-xl font-extrabold text-amber-500">{activeTickets.length}</span>
            <span className="block text-[9px] uppercase font-bold text-neutral-500">Comandas Activas</span>
          </div>
          <div className="px-4 py-2.5 bg-neutral-950 rounded-2xl text-center border border-neutral-800 shrink-0">
            <span className="block font-mono text-xl font-extrabold text-emerald-400">{pastTickets.length}</span>
            <span className="block text-[9px] uppercase font-bold text-neutral-500">Entregados Hoy</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ACTIVE COMANDAS BLOCK */}
        <div className="lg:col-span-8 bg-neutral-900 border border-neutral-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-lg font-heading font-black text-white uppercase tracking-tight flex items-center gap-1.5 pb-3 border-b border-neutral-800/85">
            <Flame className="text-orange-500 animate-pulse" size={18} />
            Comandas Pendientes en Parrilla
          </h3>

          {activeTickets.length === 0 ? (
            <div className="py-20 text-center space-y-4">
              <span className="text-5xl select-none block">😴</span>
              <h4 className="text-base font-bold text-neutral-300">¡Plancha Limpia! No hay órdenes pendientes</h4>
              <p className="text-neutral-500 text-xs max-w-sm mx-auto">
                Los clientes no han realizado pedidos en esta sesión todavia. Cambia al rol de Cliente para enviar una comanda nueva.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeTickets.map(ticket => (
                <div
                  key={ticket.id}
                  id={`employee-ticket-${ticket.id}`}
                  className={`p-4 rounded-2xl bg-neutral-950 border transition-all ${
                    ticket.status === 'pendiente' 
                      ? 'border-amber-500/40 bg-neutral-950 shadow-md' 
                      : 'border-blue-500/40 bg-blue-950/5'
                  }`}
                >
                  <div className="flex justify-between items-start text-xs pb-2 border-b border-neutral-900/40">
                    <div>
                      <span className="font-mono font-bold text-amber-500 block">Ticket: {ticket.ticketNumber}</span>
                      {ticket.customerName ? (
                        <span className="text-[10px] text-neutral-400 block mt-0.5 truncate max-w-[150px]" title={ticket.customerEmail}>
                          👤 {ticket.customerName}
                        </span>
                      ) : (
                        <span className="text-[10px] text-neutral-500 block mt-0.5">👤 Anónimo</span>
                      )}
                    </div>
                    <div className="text-right flex flex-col items-end">
                      <span className="text-neutral-500 text-[10px]">{new Date(ticket.timestamp).toLocaleTimeString()}</span>
                      <span className="text-[10px] mt-1 font-bold text-neutral-400 flex items-center gap-1">
                        {ticket.paymentMethod === 'efectivo' ? '💵 Efectivo' : '💳 Tarjeta'}
                      </span>
                    </div>
                  </div>

                  <div className="py-3 space-y-1.5 pl-1">
                    {ticket.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs font-mono text-neutral-200">
                        <span className="truncate">
                          {it.product.emoji} {it.product.name}
                        </span>
                        <span className="text-amber-400 font-extrabold bg-neutral-900 px-1.5 py-0.5 rounded text-[11px]">
                          x{it.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-neutral-900 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono">Estatus actual:</span>
                      <span className="text-[11px] font-mono uppercase font-black text-amber-400">
                        {ticket.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-1">
                      {ticket.status === 'pendiente' ? (
                        <button
                          id={`btn-prep-${ticket.id}`}
                          onClick={() => onUpdateTicketStatus(ticket.id, 'preparando')}
                          className="w-full col-span-2 py-2 bg-amber-500 text-black font-extrabold text-[11px] uppercase rounded-xl hover:bg-amber-400 transition-colors cursor-pointer"
                        >
                          🔥 Empezar a Preparar
                        </button>
                      ) : (
                        <button
                          id={`btn-finish-${ticket.id}`}
                          onClick={() => onUpdateTicketStatus(ticket.id, 'entregado')}
                          className="w-full col-span-2 py-2 bg-emerald-500 text-black font-extrabold text-[11px] uppercase rounded-xl hover:bg-emerald-400 transition-colors cursor-pointer"
                        >
                          ✔ Marcar como Entregado
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* KITCHEN SUPPLIES BAR / SIDE PANEL */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Quick stock warning panel */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-5 space-y-4">
            <h4 className="text-sm font-heading font-black text-white uppercase tracking-tight flex items-center gap-1">
              <CheckSquare className="text-emerald-500" size={16} />
              Insumos de barra
            </h4>
            
            <p className="text-neutral-400 text-xs">
              Los taqueros pueden recargar ingredientes con 1 click para que sigan habilitados en el menú.
            </p>

            {outOfStockItems.length === 0 ? (
              <div className="p-4 bg-emerald-900/10 rounded-2xl text-center border border-emerald-900/20">
                <p className="text-xs text-emerald-400 font-bold">✔ Almacén al 100%</p>
                <p className="text-[10px] text-neutral-500 mt-1">No hay ingredientes en ceros.</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                <span className="text-[10px] uppercase text-red-400 font-bold block">🚨 Agotados:</span>
                
                {outOfStockItems.map(item => {
                  const product = products.find(p => p.id === item.productId);
                  if (!product) return null;

                  return (
                    <div 
                      key={item.productId}
                      className="p-3 bg-neutral-950 rounded-xl border border-red-900/20 text-xs flex justify-between items-center"
                    >
                      <div className="flex items-center space-x-1.5 truncate">
                        <span>{product.emoji}</span>
                        <span className="font-bold text-white truncate">{product.name}</span>
                      </div>
                      <button
                        onClick={() => onUpdateStock(item.productId, 30)}
                        className="px-2 py-1 bg-emerald-500 hover:bg-emerald-400 text-black font-mono font-bold text-[10px] uppercase rounded-lg cursor-pointer"
                      >
                        Surtir +30
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
            
            <div className="space-y-2.5">
              <span className="text-[10px] uppercase text-neutral-400 font-bold block">Insumos disponibles bajos:</span>
              
              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                {inventory
                  .filter(i => i.stock > 0 && i.stock <= 5)
                  .map(item => {
                    const product = products.find(p => p.id === item.productId);
                    if (!product) return null;

                    return (
                      <div 
                        key={item.productId}
                        className="p-2.5 bg-neutral-950 rounded-xl border border-neutral-800 text-xs flex justify-between items-center"
                      >
                        <span className="text-neutral-300">
                          {product.emoji} {product.name}
                        </span>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-amber-500 font-mono">{item.stock} c/u</span>
                          <button
                            onClick={() => onUpdateStock(item.productId, item.stock + 20)}
                            className="text-[10px] text-emerald-400 hover:underline cursor-pointer"
                          >
                            +20
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

          </div>

          {/* Delivered Archive history list */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-5 space-y-3">
            <h4 className="text-sm font-heading font-black text-white uppercase tracking-tight flex items-center gap-1">
              <CheckCircle className="text-emerald-500" size={16} />
              Últimas Comandas Entregadas
            </h4>

            {pastTickets.length === 0 ? (
              <p className="text-neutral-500 text-xs text-center py-6">
                No hay tickets completados todavía.
              </p>
            ) : (
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {pastTickets.map(ticket => (
                  <div 
                    key={ticket.id}
                    className="p-3 bg-neutral-950 border border-neutral-900 rounded-xl text-xs space-y-1"
                  >
                    <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                      <span className="font-semibold text-emerald-400">ID: {ticket.ticketNumber}</span>
                      <span>Total: ${ticket.totalPrice} MXN</span>
                    </div>
                    {ticket.customerName && (
                      <div className="text-[9px] text-neutral-400 flex justify-between">
                        <span>👤 {ticket.customerName}</span>
                        <span>{ticket.paymentMethod === 'efectivo' ? '💵 Efectivo' : '💳 Tarjeta'}</span>
                      </div>
                    )}
                    <p className="text-neutral-400 truncate pl-1 text-[11px] pt-0.5">
                      {ticket.items.map(it => `${it.product.emoji} ${it.product.name} (x${it.quantity})`).join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
