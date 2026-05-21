import React, { useState, FormEvent } from 'react';
import { Product, InventoryItem, OrderTicket, CategoryType } from '../types';
import { 
  FileText, ClipboardList, PlusCircle, AlertCircle, TrendingUp, CheckCircle, Clock, Trash2, ShieldAlert
} from 'lucide-react';

interface AdminViewProps {
  products: Product[];
  inventory: InventoryItem[];
  tickets: OrderTicket[];
  onAddProduct: (newProduct: Product, initialStock: number) => void;
  onUpdateStock: (productId: string, newStock: number) => void;
  onDeleteProduct: (productId: string) => void;
  onClearTickets: () => void;
}

export default function AdminView({
  products,
  inventory,
  tickets,
  onAddProduct,
  onUpdateStock,
  onDeleteProduct,
  onClearTickets
}: AdminViewProps) {
  // Navigation tabs for Admin view
  const [adminTab, setAdminTab] = useState<'tickets' | 'reporte' | 'productos'>('tickets');

  // Fields for adding a new product
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<CategoryType>('tacos');
  const [newProdPrice, setNewProdPrice] = useState<number>(18);
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdEmoji, setNewProdEmoji] = useState('🌮');
  const [newProdStock, setNewProdStock] = useState<number>(20);
  
  // Feedback message upon addition
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // Calculate high-contrast stats for Admin
  const totalSalesCount = tickets.length;
  const totalEarnings = tickets.reduce((acc, tk) => acc + tk.totalPrice, 0);
  
  // Calculate payment method sales split
  const cashSales = tickets.filter(t => t.paymentMethod === 'efectivo' || !t.paymentMethod).reduce((sum, t) => sum + t.totalPrice, 0);
  const cardSales = tickets.filter(t => t.paymentMethod === 'tarjeta').reduce((sum, t) => sum + t.totalPrice, 0);

  // Inventario: compute what is in stock versus what is missing
  const inStockItems = inventory.filter(item => item.stock > 0);
  const outOfStockItems = inventory.filter(item => item.stock === 0);

  // Emoji mapping for category additions
  const handleCategoryChange = (cat: CategoryType) => {
    setNewProdCategory(cat);
    if (cat === 'tacos') setNewProdEmoji('🌮');
    else if (cat === 'bebidas') setNewProdEmoji('🥤');
    else setNewProdEmoji('🧅');
  };

  const handleSubmitNewProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) {
      alert('Por favor escribe un nombre válido');
      return;
    }

    const newId = `prod-${Date.now()}`;
    const product: Product = {
      id: newId,
      name: newProdName,
      category: newProdCategory,
      price: Number(newProdPrice),
      description: newProdDesc || 'Producto fresco agregado al menú de la taquería.',
      emoji: newProdEmoji
    };

    onAddProduct(product, Number(newProdStock));
    
    // Clear fields
    setNewProdName('');
    setNewProdDesc('');
    setNewProdStock(20);
    setNewProdPrice(18);
    
    // Show feedback
    setFeedbackMsg(`¡Excelente! "${product.name}" ha sido agregado.`);
    setTimeout(() => setFeedbackMsg(''), 3500);
  };

  return (
    <div className="space-y-6">
      
      {/* High Contrast Key Metrics Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Metric 1: Ventas Hoy (HIGH CONTRAST STYLE) */}
        <div className="bg-white border border-slate-200 p-6 rounded-3xl relative overflow-hidden flex items-center justify-between shadow-sm">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-orange-600"></div>
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
              Ventas Hoy
            </span>
            <span className="text-3xl font-heading font-black text-slate-900 block mt-1">
              $ {totalEarnings} MXN
            </span>
            <div className="flex gap-2 text-[10px] font-mono text-slate-500 mt-1">
              <span className="text-emerald-650 bg-emerald-50 px-1 rounded">💵 Efec: ${cashSales}</span>
              <span className="text-blue-650 bg-blue-50 px-1 rounded">💳 Tarj: ${cardSales}</span>
            </div>
            <span className="text-[10px] text-orange-600 font-mono block mt-1 font-bold">
              ★ {totalSalesCount} órdenes consolidadas hoy
            </span>
          </div>
          <p className="text-4xl">💰</p>
        </div>

        {/* Metric 2: Inventario General */}
        <div className="bg-white border border-slate-200 p-6 rounded-3xl relative overflow-hidden flex items-center justify-between shadow-sm">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500"></div>
          <div>
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
              Estatus de Barra
            </span>
            <span className="text-3xl font-heading font-black text-emerald-600 block mt-1">
              {inStockItems.length} Activos
            </span>
            <span className="text-xs text-slate-500 font-mono block mt-1">
              {outOfStockItems.length} agotados / por surtir
            </span>
          </div>
          <p className="text-4xl text-emerald-500">📊</p>
        </div>

        {/* Metric 3: Resumen Coherente */}
        <div className="bg-white border border-slate-200 p-6 rounded-3xl relative overflow-hidden flex items-center justify-between shadow-sm">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-500"></div>
          <div>
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
              Rendimiento Taquería
            </span>
            <span className="text-xl font-heading font-black text-blue-600 block mt-1 uppercase">
              {totalSalesCount > 0 ? 'Flujo de Caja Activo' : 'Esperando Clientes'}
            </span>
            <span className="text-xs text-slate-500 font-mono block mt-1">
              Modo Administrador Autorizado 🔑
            </span>
          </div>
          <p className="text-4xl">🌮</p>
        </div>

      </div>

      {/* Main Dashboard section: Left column has views, Right has summary notes */}
      <div className="flex flex-col xl:flex-row gap-6">
        
        {/* Tab content area */}
        <div className="flex-1 bg-white border border-slate-200 rounded-3xl p-6 min-h-[460px] flex flex-col justify-between shadow-sm text-slate-800">
          
          <div>
            {/* Header tab details */}
            <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-heading font-black text-slate-900 uppercase tracking-tight">
                {adminTab === 'tickets' && 'Comandero General'}
                {adminTab === 'reporte' && 'Reporte Real de Consumo'}
                {adminTab === 'productos' && 'Administrar Menú / Agregar Producto'}
              </h3>
              
              {adminTab === 'tickets' && tickets.length > 0 && (
                <button
                  id="btn-clear-tickets"
                  onClick={onClearTickets}
                  className="px-3 py-1.5 text-xs font-mono font-bold text-red-600 hover:text-red-700 bg-red-50 border border-red-200 rounded-xl hover:bg-red-105 cursor-pointer transition-colors"
                >
                  Limpiar Historial
                </button>
              )}
            </div>

            {/* TAB CONTENT 1: TICKETS */}
            {adminTab === 'tickets' && (
              <div className="space-y-4">
                {tickets.length === 0 ? (
                  <div className="py-16 text-center space-y-3">
                    <span className="text-4xl select-none">🧾</span>
                    <h4 className="text-base font-heading font-black text-slate-800 uppercase">No hay tickets hoy</h4>
                    <p className="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed">
                      Las compras que realicen tus clientes aparecerán aquí de forma inmediata en tiempo real, actualizando balances e inventario de carne y bebidas.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tickets.map(ticket => (
                      <div
                        key={ticket.id}
                        id={`ticket-card-${ticket.id}`}
                        className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                      >
                        <div className="flex justify-between items-start text-xs border-b border-slate-100 pb-2">
                          <div>
                            <span className="font-mono font-bold text-orange-600 block">Ticket: {ticket.ticketNumber}</span>
                            {ticket.customerName ? (
                              <span className="text-[10px] text-slate-500 block font-bold leading-tight mt-0.5" title={ticket.customerEmail}>
                                👤 {ticket.customerName}
                              </span>
                            ) : (
                              <span className="text-[10px] text-slate-400 block mt-0.5 border-b border-slate-50">👤 Anónimo</span>
                            )}
                          </div>
                          <div className="text-right flex flex-col items-end">
                            <span className="text-slate-400 text-[10px]">{new Date(ticket.timestamp).toLocaleTimeString()}</span>
                            <span className="text-[9px] font-mono font-bold text-slate-500 mt-1 bg-slate-100 px-1.5 py-0.5 rounded-md">
                              {ticket.paymentMethod === 'efectivo' ? '💵 Efectivo' : '💳 Tarjeta'}
                            </span>
                          </div>
                        </div>
                        
                        <div className="space-y-1 pl-1">
                          {ticket.items.map((it, idx) => (
                            <div key={idx} className="flex justify-between text-xs font-mono text-slate-700">
                              <span>
                                {it.product.emoji} {it.product.name}
                              </span>
                              <span className="text-slate-900 font-bold">x{it.quantity}</span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
                          <div className="flex items-center space-x-1.5">
                            {ticket.status === 'pendiente' && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-orange-105 text-orange-600 border border-orange-200">
                                <Clock size={10} className="mr-1 animate-spin" /> Pendiente
                              </span>
                            )}
                            {ticket.status === 'preparando' && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-100 text-blue-600 border border-blue-200">
                                <Clock size={10} className="mr-1" /> Preparando
                              </span>
                            )}
                            {ticket.status === 'entregado' && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-100 text-emerald-600 border border-emerald-200">
                                <CheckCircle size={10} className="mr-1" /> Entregado
                              </span>
                            )}
                          </div>
                          
                          <span className="text-sm font-mono font-bold text-orange-600">
                            ${ticket.totalPrice} MXN
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT 2: REPORTE DE INVENTARIO (Real Coherence, No Invented) */}
            {adminTab === 'reporte' && (
              <div className="space-y-6">
                
                {/* Visual inventory status briefing */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-400 font-mono">Resumen de Almacén</p>
                    <h4 className="text-sm font-heading font-black text-slate-900 uppercase flex items-center gap-1.5">
                      <AlertCircle className="text-orange-600" size={16} />
                      {outOfStockItems.length > 0 
                        ? `Alerta: Hay ${outOfStockItems.length} insumos agotados`
                        : "Todos los insumos del menú se encuentran abastecidos"}
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Este reporte refleja exactamente la cantidad disponible en cocina. Las compras de clientes deducen stock en tiempo real.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* IN STOCK LIST */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono font-bold uppercase text-emerald-600 tracking-wider">
                      ✔ Disponible en Barra ({inStockItems.length})
                    </h4>
                    
                    <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
                      {inStockItems.map(item => {
                        const product = products.find(p => p.id === item.productId);
                        if (!product) return null;
                        
                        return (
                          <div
                            key={item.productId}
                            id={`inv-instock-${item.productId}`}
                            className="flex justify-between items-center p-3 rounded-xl bg-slate-50 text-xs border border-slate-200"
                          >
                            <div className="flex items-center space-x-2">
                              <span>{product.emoji}</span>
                              <span className="font-bold text-slate-800">{product.name}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <span className="text-slate-500 font-mono">
                                Cantidad: <strong className="text-emerald-600 font-bold">{item.stock}</strong>
                              </span>
                              <div className="w-16 bg-slate-200 h-1.5 rounded-full overflow-hidden">
                                <div 
                                  className="bg-emerald-500 h-full" 
                                  style={{ width: `${Math.min(100, (item.stock / item.maxStock) * 100)}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* OUT OF STOCK OR LOW STOCK LIST */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono font-bold uppercase text-red-500 tracking-wider">
                      ⚠️ Insumos Agotados / Por Surtir ({outOfStockItems.length})
                    </h4>

                    {outOfStockItems.length === 0 ? (
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-400">
                        Excelente, ningún ingrediente está en ceros.
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
                        {outOfStockItems.map(item => {
                          const product = products.find(p => p.id === item.productId);
                          if (!product) return null;

                          return (
                            <div
                              key={item.productId}
                              id={`inv-outstock-${item.productId}`}
                              className="flex flex-col p-3 rounded-xl bg-red-50 border border-red-200 text-xs gap-1"
                            >
                              <div className="flex justify-between items-center">
                                <div className="flex items-center space-x-2">
                                  <span>{product.emoji}</span>
                                  <span className="font-bold text-slate-800">{product.name}</span>
                                </div>
                                <span className="font-mono text-red-600 font-bold uppercase text-[10px] px-2 py-0.5 bg-red-100 border border-red-200 rounded-full animate-pulse">
                                  No disponible
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                                Falta stock de este producto. El cliente ya no lo visualizará como disponible para ordenar.
                              </p>
                              <div className="mt-2 flex items-center justify-end gap-2">
                                <span className="text-[10px] font-mono text-slate-400">Surtir stock rápido:</span>
                                <button
                                  onClick={() => onUpdateStock(item.productId, 20)}
                                  className="px-2.5 py-1 bg-orange-600 text-white text-[10px] uppercase font-bold rounded-lg hover:bg-orange-700 cursor-pointer"
                                >
                                  +20 unidades
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                </div>

              </div>
            )}

            {/* TAB CONTENT 3: PRODUCTOS (Manage & Add menu option) */}
            {adminTab === 'productos' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* ADD PRODUCT FORM */}
                <form 
                  onSubmit={handleSubmitNewProduct}
                  className="lg:col-span-12 xl:col-span-5 p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4"
                >
                  <h4 className="text-xs font-mono font-bold uppercase text-orange-600 tracking-wider">
                    ✍ Agregar Nuevo Producto
                  </h4>

                  {feedbackMsg && (
                    <div className="p-3 bg-emerald-50 text-emerald-700 text-xs border border-emerald-200 rounded-xl animate-fade-in font-sans font-semibold">
                      {feedbackMsg}
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-500 font-bold block">Nombre del Producto</label>
                    <input
                      type="text"
                      id="input-prod-name"
                      placeholder="Ej. Taco de Campechano Extra XL"
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-bold block">Categoría</label>
                      <select
                        id="select-prod-category"
                        value={newProdCategory}
                        onChange={(e) => handleCategoryChange(e.target.value as CategoryType)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-orange-500"
                      >
                        <option value="tacos">🌮 Taco</option>
                        <option value="bebidas">🥤 Bebida</option>
                        <option value="extras">🧅 Extra / Barra</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-bold block">Emoji Visual</label>
                      <input
                        type="text"
                        id="input-prod-emoji"
                        maxLength={2}
                        value={newProdEmoji}
                        onChange={(e) => setNewProdEmoji(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-center text-slate-800 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-bold block">Precio ($ MXN)</label>
                      <input
                        type="number"
                        id="input-prod-price"
                        min={1}
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(Number(e.target.value))}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-bold block">Stock Inicial</label>
                      <input
                        type="number"
                        id="input-prod-stock"
                        min={1}
                        value={newProdStock}
                        onChange={(e) => setNewProdStock(Number(e.target.value))}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-500 font-bold block">Descripción o Sabor</label>
                    <textarea
                      id="input-prod-desc"
                      rows={2}
                      placeholder="Describe la carne, sus hierbas y marinados"
                      value={newProdDesc}
                      onChange={(e) => setNewProdDesc(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <button
                    type="submit"
                    id="btn-add-product"
                    className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-heading font-black text-xs uppercase tracking-wide rounded-xl mt-2 cursor-pointer transition-all"
                  >
                    + Agregar Producto al Menú
                  </button>
                </form>

                {/* PRODUCT MANAGEMENT LIST OR REFILL LEVELS */}
                <div className="lg:col-span-12 xl:col-span-7 space-y-3">
                  <h4 className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider">
                    📝 Lista y Gestión de Precios/Existencias ({products.length})
                  </h4>

                  <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                    {products.map(product => {
                      const stockItem = inventory.find(i => i.productId === product.id);
                      const currentStock = stockItem ? stockItem.stock : 0;

                      return (
                        <div
                          key={product.id}
                          id={`manage-prod-${product.id}`}
                          className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs gap-3"
                        >
                          <div className="flex items-center space-x-2.5 truncate">
                            <span className="text-base p-1.5 bg-white border border-slate-100 rounded-lg">{product.emoji}</span>
                            <div className="truncate">
                              <h5 className="font-bold text-slate-800 truncate">{product.name}</h5>
                              <p className="text-slate-500 text-[10px] capitalize">
                                Cat: {product.category} • Price: ${product.price} MXN
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3 shrink-0">
                            <div className="flex items-center space-x-1">
                              <span className="text-slate-400 font-mono text-[10px]">Stock:</span>
                              <input
                                type="number"
                                className="w-12 bg-white border border-slate-200 px-1.5 py-1 text-center font-mono font-bold text-slate-800 text-[11px] rounded"
                                value={currentStock}
                                onChange={(e) => onUpdateStock(product.id, Number(e.target.value))}
                              />
                            </div>

                            <button
                              onClick={() => onDeleteProduct(product.id)}
                              type="button"
                              className="p-1.5 text-slate-400 hover:text-red-600 bg-white border border-slate-100 rounded-lg hover:border-red-100 cursor-pointer"
                              title="Eliminar producto"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* Core admin sub-tab navigator */}
          <div className="mt-8 pt-4 border-t border-slate-100 flex p-1.5 bg-slate-100 rounded-2xl gap-2 max-w-lg mx-auto w-full">
            <button
              id="admin-sub-tab-tickets"
              onClick={() => setAdminTab('tickets')}
              className={`flex-1 py-2.5 rounded-xl font-mono text-xs font-bold uppercase flex items-center justify-center space-x-1.5 transition-all ${
                adminTab === 'tickets'
                  ? 'bg-orange-600 text-white font-black'
                  : 'text-slate-600 hover:bg-slate-200/50'
              }`}
            >
              <ClipboardList size={14} />
              <span>Tickets</span>
            </button>

            <button
              id="admin-sub-tab-reporte"
              onClick={() => setAdminTab('reporte')}
              className={`flex-1 py-2.5 rounded-xl font-mono text-xs font-bold uppercase flex items-center justify-center space-x-1.5 transition-all ${
                adminTab === 'reporte'
                  ? 'bg-orange-600 text-white font-black'
                  : 'text-slate-600 hover:bg-slate-200/50'
              }`}
            >
              <FileText size={14} />
              <span>Inventario</span>
            </button>

            <button
              id="admin-sub-tab-productos"
              onClick={() => setAdminTab('productos')}
              className={`flex-1 py-2.5 rounded-xl font-mono text-xs font-bold uppercase flex items-center justify-center space-x-1.5 transition-all ${
                adminTab === 'productos'
                  ? 'bg-orange-600 text-white font-black'
                  : 'text-slate-600 hover:bg-slate-200/50'
              }`}
            >
              <PlusCircle size={14} />
              <span>Productos</span>
            </button>
          </div>

        </div>

        {/* Informative sidebar to enforce real coherence / no invented data */}
        <div className="w-full xl:w-80 shrink-0 space-y-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-5 space-y-4 text-xs shadow-sm">
            <h4 className="font-heading font-black text-slate-900 uppercase tracking-tight text-sm flex items-center gap-1.5">
              <ShieldAlert className="text-orange-600" size={16} />
              Seguimiento Operativo
            </h4>
            
            <p className="text-slate-500 leading-relaxed">
              Este comandante centraliza toda la interacción de la venta. Si un cliente añade tacos o bebidas, usted podrá ver el ticket inmediatamente reflejado en <strong className="text-slate-800">"Tickets"</strong>.
            </p>

            <div className="p-3 bg-slate-50 rounded-xl space-y-2 border border-slate-200 text-slate-600">
              <span className="text-[10px] uppercase text-slate-400 tracking-wider block font-bold">Instrucciones:</span>
              <ul className="space-y-1.5 text-slate-500 font-sans list-disc list-inside">
                <li>En <strong className="text-orange-600 font-bold">"Tickets"</strong> verás los pedidos activos del cliente de hoy.</li>
                <li>En <strong className="text-emerald-600 font-bold">"Inventario"</strong> verás la cuenta real de insumos que se consumen al despachar comida.</li>
                <li>En <strong className="text-blue-600 font-bold">"Productos"</strong> podrás dar de alta nuevos tacos o bebidas.</li>
              </ul>
            </div>

            <div className="p-3 bg-orange-50 rounded-xl text-orange-700 font-medium">
              * Nota: Los cambios de inventario modifican directamente las opciones del cliente al momento.
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
