import { useState } from 'react';
import { Product, InventoryItem, CartItem, GoogleUser } from '../types';
import { ShoppingBag, Star, RefreshCw, Layers, CheckCircle, Info, Lock, LogOut } from 'lucide-react';
import SpreenLogo from './SpreenLogo';

interface ClientViewProps {
  products: Product[];
  inventory: InventoryItem[];
  onPlaceOrder: (
    items: CartItem[],
    paymentMethod: 'efectivo' | 'tarjeta',
    customerName?: string,
    customerEmail?: string
  ) => void;
  triggerConfetti: () => void;
  googleUser: GoogleUser | null;
  onLoginGoogle: (user: GoogleUser) => void;
  onLogoutGoogle: () => void;
}

export default function ClientView({ products, inventory, onPlaceOrder, triggerConfetti, googleUser, onLoginGoogle, onLogoutGoogle }: ClientViewProps) {
  const [activeCategory, setActiveCategory] = useState<'tacos' | 'bebidas' | 'extras'>('tacos');
  const [quantities, setQuantities] = useState<{ [productId: string]: number }>({});
  const [showOrderSuccessModal, setShowOrderSuccessModal] = useState(false);
  const [recentOrderTotal, setRecentOrderTotal] = useState(0);
  const [recentTicketNum, setRecentTicketNum] = useState('');
  
  // Custom states for payment choice and Google auth simulation
  const [paymentMethod, setPaymentMethod] = useState<'efectivo' | 'tarjeta'>('efectivo');
  const [showGoogleLoginModal, setShowGoogleLoginModal] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');
  const [loginError, setLoginError] = useState('');
  const [recentPaymentMethod, setRecentPaymentMethod] = useState<'efectivo' | 'tarjeta'>('efectivo');

  // Get stock for a specific product
  const getProductStock = (productId: string): number => {
    const item = inventory.find(i => i.productId === productId);
    return item ? item.stock : 0;
  };

  // Handle increment
  const handleIncrement = (product: Product) => {
    const currentStock = getProductStock(product.id);
    const count = quantities[product.id] || 0;
    
    if (count < currentStock) {
      setQuantities({
        ...quantities,
        [product.id]: count + 1,
      });
    }
  };

  // Handle decrement
  const handleDecrement = (product: Product) => {
    const count = quantities[product.id] || 0;
    if (count > 0) {
      setQuantities({
        ...quantities,
        [product.id]: count - 1,
      });
    }
  };

  // Reset counters for that item
  const handleRemove = (productId: string) => {
    setQuantities({
      ...quantities,
      [productId]: 0,
    });
  };

  // Filter products by category
  const filteredProducts = products.filter(p => p.category === activeCategory);

  // Derive cart items
  const cartItems: CartItem[] = Object.keys(quantities)
    .filter(id => (quantities[id] || 0) > 0)
    .map(id => {
      const product = products.find(p => p.id === id);
      return {
        product: product!,
        quantity: quantities[id] || 0
      };
    })
    .filter(item => item.product !== undefined);

  // Total order price
  const totalPrice = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  // Submit order
  const handleOrderSubmit = () => {
    if (cartItems.length === 0) return;
    if (!googleUser) {
      setShowGoogleLoginModal(true);
      return;
    }

    // Generate random order ticket #
    const tkNum = 'TK-' + Math.floor(1000 + Math.random() * 9000);
    setRecentTicketNum(tkNum);
    setRecentOrderTotal(totalPrice);
    setRecentPaymentMethod(paymentMethod);
    
    // Call parent to log ticket & deduct inventory
    onPlaceOrder(cartItems, paymentMethod, googleUser.name, googleUser.email);

    // Reset client view quantity selections
    setQuantities({});

    // Pop the confetti and display modal
    triggerConfetti();
    setShowOrderSuccessModal(true);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 relative">
      
      {/* LEFT COLUMN: MENU ITEMS */}
      <div className="flex-1 space-y-6">
        
        {/* Banner header to represent a beautiful, high-end Taqueria */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="absolute -top-12 -left-12 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-orange-600/5 rounded-full blur-2xl"></div>
          
          <div className="relative z-10 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 text-orange-600 mb-1">
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-orange-600 pl-1">Tradición Pura</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-heading font-black text-slate-900 leading-tight uppercase">
              Ordena tus tacos frescos
            </h2>
            <p className="text-slate-500 text-xs mt-1 max-w-md leading-relaxed">
              Tacos hechos al momento en tortilla caliente de maíz con cilantro, cebolla, jalapeños y limones frescos. ¡Directo a tu mesa!
            </p>
          </div>

          <div className="flex flex-col items-center justify-center border border-dashed border-slate-300 p-4 rounded-2xl bg-slate-50/50 text-center relative z-10 w-full md:w-auto md:min-w-[150px] shadow-2xs">
            <SpreenLogo size={46} highlighted={true} />
            <span className="text-xs font-mono font-bold text-orange-600 mt-2">TACOS SPREEN ABIERTO</span>
            <span className="text-[10px] text-slate-400 font-mono mt-0.5">Villas del Sol, MX</span>
          </div>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex p-1.5 bg-slate-100 border border-slate-200/80 rounded-2xl gap-2 w-full">
          <button
            id="cat-tab-tacos"
            onClick={() => setActiveCategory('tacos')}
            className={`flex-1 py-3 px-4 rounded-xl font-heading font-black text-xs uppercase tracking-wide flex items-center justify-center space-x-2 transition-all ${
              activeCategory === 'tacos'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <span className="text-lg">🌮</span>
            <span>Tacos Especiales</span>
          </button>

          <button
            id="cat-tab-bebidas"
            onClick={() => setActiveCategory('bebidas')}
            className={`flex-1 py-3 px-4 rounded-xl font-heading font-black text-xs uppercase tracking-wide flex items-center justify-center space-x-2 transition-all ${
              activeCategory === 'bebidas'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <span className="text-lg">🥤</span>
            <span>Bebidas Frías</span>
          </button>

          <button
            id="cat-tab-extras"
            onClick={() => setActiveCategory('extras')}
            className={`flex-1 py-3 px-4 rounded-xl font-heading font-black text-xs uppercase tracking-wide flex items-center justify-center space-x-2 transition-all ${
              activeCategory === 'extras'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <span className="text-lg">🧅</span>
            <span>Extras / Barra</span>
          </button>
        </div>

        {/* Product Grid - No Images, as requested */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProducts.map(product => {
            const stock = getProductStock(product.id);
            const isOutOfStock = stock <= 0;
            const quantity = quantities[product.id] || 0;

            return (
              <div
                key={product.id}
                id={`product-card-${product.id}`}
                className={`group flex flex-col justify-between p-5 rounded-3xl bg-white border ${
                  isOutOfStock 
                    ? 'border-red-200 bg-red-50/30 opacity-60' 
                    : quantity > 0
                    ? 'border-orange-500 bg-orange-50/20 shadow-sm' 
                    : 'border-slate-200 hover:border-slate-300 hover:shadow-sm'
                } transition-all duration-200`}
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2.5">
                      <span className="text-2xl p-2 bg-slate-100 rounded-xl">{product.emoji}</span>
                      <div>
                        <h4 className="font-heading font-black text-slate-900 text-base group-hover:text-orange-600 transition-colors">
                          {product.name}
                        </h4>
                        <span className="text-orange-600 font-mono text-xs font-bold block mt-0.5">
                          ${product.price} MXN c/u
                        </span>
                      </div>
                    </div>

                    {isOutOfStock ? (
                      <span className="px-2.5 py-1 text-[10px] font-mono font-bold bg-red-100 text-red-600 border border-red-200 rounded-full animate-pulse uppercase">
                        Agotado
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 text-[10px] font-mono text-slate-500 rounded-full bg-slate-100">
                        Disponibles: <strong className="text-slate-900">{stock}</strong>
                      </span>
                    )}
                  </div>

                  <p className="text-slate-500 text-xs mt-3 min-h-[32px] leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  {isOutOfStock ? (
                    <div className="w-full text-center py-1.5 px-3 bg-red-50 rounded-xl border border-red-100">
                      <p className="text-xs font-bold text-red-600 flex items-center justify-center space-x-1">
                        <span>⚠</span>
                        <span>Por el momento no lo tenemos</span>
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-slate-400 font-mono mr-1">Cantidad:</span>
                        <button
                          type="button"
                          id={`btn-dec-${product.id}`}
                          onClick={() => handleDecrement(product)}
                          disabled={quantity === 0}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed text-sm transition-colors cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-6 text-center font-mono text-sm font-black text-slate-900">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          id={`btn-inc-${product.id}`}
                          onClick={() => handleIncrement(product)}
                          disabled={quantity >= stock}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white bg-orange-600 hover:bg-orange-700 disabled:opacity-40 disabled:cursor-not-allowed font-bold text-sm transition-colors cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      {quantity > 0 && (
                        <span className="text-xs font-mono font-extrabold text-orange-600 bg-orange-50 px-2 py-1 rounded-lg">
                          ${quantity * product.price} MXN
                        </span>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT COLUMN: ORDER PANEL ("Pestaña con la orden") */}
      <div id="order-panel-sidebar" className="w-full lg:w-80 shrink-0">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sticky top-6 shadow-md flex flex-col justify-between min-h-[500px]">
          
          <div>
            {/* Sidebar Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="text-orange-600" size={20} />
                <h3 className="text-lg font-heading font-black text-slate-900 uppercase tracking-tight">
                  Tu Orden
                </h3>
              </div>
              <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-slate-100 text-slate-500 rounded-full">
                {cartItems.length} items
              </span>
            </div>

            {/* Cart Items List */}
            {cartItems.length === 0 ? (
              <div className="py-20 text-center flex flex-col items-center justify-center space-y-4">
                <div className="text-5xl text-slate-300 select-none">🌮</div>
                <p className="text-slate-800 font-heading font-black text-sm uppercase tracking-wide">
                  Tu comanda está vacía
                </p>
                <p className="text-slate-400 text-[11px] leading-relaxed px-4">
                  Selecciona la cantidad de tacos o bebidas del menú izquierdo para agregar a tu cuenta.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 max-h-[280px] overflow-y-auto pr-1">
                {cartItems.map(item => (
                  <div
                    key={item.product.id}
                    id={`cart-item-${item.product.id}`}
                    className="flex justify-between items-start p-2.5 rounded-2xl bg-slate-50 hover:bg-slate-100/65 transition-colors border border-slate-100"
                  >
                    <div className="flex-1 min-w-0 pr-2">
                      <div className="flex items-center space-x-1.5">
                        <span className="text-base shrink-0">{item.product.emoji}</span>
                        <h4 className="text-xs font-heading font-bold text-slate-800 truncate">
                          {item.product.name}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2 mt-1 pl-5">
                        <span className="text-[10px] font-mono text-slate-400">
                          {item.quantity} x ${item.product.price}
                        </span>
                        <button
                          onClick={() => handleRemove(item.product.id)}
                          className="text-[10px] font-mono text-red-600 hover:underline hover:text-red-700 cursor-pointer"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-700 shrink-0">
                      ${item.quantity * item.product.price} MXN
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Checkout Area */}
          <div className="mt-6 pt-4 border-t border-slate-100 space-y-4">
            
            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                Método de Pago:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('efectivo')}
                  className={`py-2 px-3 rounded-xl border font-heading font-black text-[11px] uppercase tracking-tight flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                    paymentMethod === 'efectivo'
                      ? 'border-orange-600 bg-orange-50 text-orange-600 shadow-xs'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>💵</span>
                  <span>Efectivo</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('tarjeta')}
                  className={`py-2 px-3 rounded-xl border font-heading font-black text-[11px] uppercase tracking-tight flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                    paymentMethod === 'tarjeta'
                      ? 'border-orange-600 bg-orange-50 text-orange-600 shadow-xs'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>💳</span>
                  <span>Tarjeta</span>
                </button>
              </div>
            </div>

            {/* Google Authentication Box */}
            <div className="space-y-2 border-t border-slate-100 pt-3">
              {googleUser ? (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center justify-between shadow-xs">
                  <div className="flex items-center space-x-2 min-w-0">
                    <img
                      src={googleUser.picture}
                      alt={googleUser.name}
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full border border-slate-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-slate-800 truncate leading-tight">
                        {googleUser.name}
                      </p>
                      <p className="text-[9px] font-mono text-slate-450 truncate leading-none mt-0.5">
                        {googleUser.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onLogoutGoogle}
                    className="p-1 px-2 text-[10px] font-mono font-bold text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                    title="Cerrar sesión de Google"
                  >
                    Salir
                  </button>
                </div>
              ) : (
                <div className="bg-slate-50 border border-slate-205 rounded-2xl p-4 text-center space-y-2.5">
                  <p className="text-[11px] text-slate-500 leading-normal font-medium">
                    Por seguridad, inicia sesión con Google para el comandeo:
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowGoogleLoginModal(true)}
                    className="w-full py-2.5 px-4 bg-white hover:bg-slate-50 text-slate-700 font-heading font-black text-[11px] uppercase tracking-tight rounded-xl border border-slate-200 flex items-center justify-center space-x-2 transition-all shadow-xs cursor-pointer active:scale-95"
                  >
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    <span>Iniciar con Google</span>
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-1.5 font-mono text-sm text-slate-500 pt-2 border-t border-slate-100">
              <div className="flex justify-between text-xs">
                <span>Subtotal:</span>
                <span className="text-slate-800">${totalPrice} MXN</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>IVA (Incluido):</span>
                <span className="text-slate-800">$0 MXN</span>
              </div>
              <div className="flex justify-between text-slate-900 font-heading text-base font-black pt-2 border-t border-slate-100">
                <span className="uppercase">Total a Pagar:</span>
                <span className="text-orange-600 font-mono">${totalPrice} MXN</span>
              </div>
            </div>

            <button
              id="btn-obtener-orden"
              onClick={handleOrderSubmit}
              disabled={cartItems.length === 0}
              className="w-full relative overflow-hidden group py-4 px-6 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-heading font-black text-xs uppercase tracking-wider text-center transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-sm cursor-pointer disabled:opacity-40 disabled:transform-none"
            >
              <span>{googleUser ? '¡Obtener Orden! 🧾' : 'Inicia Sesión para Ordenar 🔑'}</span>
            </button>
          </div>

        </div>
      </div>

      {/* SUCCESS MODAL TRIGGERED WITH CONFETTI */}
      {showOrderSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm transition-all animate-fade-in">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 border border-slate-200 text-center shadow-2xl relative overflow-hidden text-slate-800">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-orange-600"></div>
            
            <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-orange-100">
              <CheckCircle size={36} />
            </div>

            <h3 className="text-2xl font-black font-heading text-slate-900 uppercase tracking-tight">
              ¡Tu orden ya está en camino! 🚴‍♂️💨
            </h3>
            
            <p className="text-slate-500 text-xs mt-2 max-w-xs mx-auto leading-relaxed">
              Te hemos asignado el boleto <strong className="text-orange-600 font-mono">{recentTicketNum}</strong>. El taquero está preparando tus tacos al momento.
            </p>

            {/* Receipt detail block inside modal */}
            <div className="my-5 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-left font-mono text-[11px] space-y-1">
              <div className="text-[10px] text-slate-400 flex justify-between uppercase font-black">
                <span>TACOS SPREEN</span>
                <span>{new Date().toLocaleTimeString()}</span>
              </div>
              <div className="text-xs text-orange-600 font-bold mt-1">Ticket: {recentTicketNum}</div>
              <div className="h-px bg-slate-200 border-t border-dashed my-2"></div>
              
              <div className="text-slate-600 space-y-1.5 font-medium">
                <div>
                  <span className="text-slate-400 font-mono text-[9px] uppercase block leading-none">Cliente Google:</span>
                  <span className="text-slate-800 font-sans font-bold text-xs">{googleUser?.name}</span>
                  <span className="text-slate-500 block text-[10px]">{googleUser?.email}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-mono text-[9px] uppercase block leading-none">Método de Pago:</span>
                  <span className="text-slate-800 font-sans font-bold text-xs">
                    {recentPaymentMethod === 'efectivo' ? '💵 Efectivo (Al recibir)' : '💳 Tarjeta de Crédito/Débito'}
                  </span>
                </div>
              </div>

              <div className="h-px bg-slate-200 border-t border-dashed my-2"></div>

              <div className="flex justify-between font-bold text-slate-800 text-xs mt-2 pt-1">
                <span>IMPORTE TOTAL:</span>
                <span className="text-orange-600 font-mono text-sm">${recentOrderTotal} MXN</span>
              </div>
            </div>

            <button
              onClick={() => setShowOrderSuccessModal(false)}
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-heading font-black text-xs uppercase tracking-wide rounded-xl transition-all cursor-pointer"
            >
              Entendido / Seguir Comprando
            </button>
          </div>
        </div>
      )}

      {/* GOOGLE SIGN IN MODAL */}
      {showGoogleLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm transition-all animate-fade-in text-slate-800">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 border border-slate-200 shadow-2xl relative overflow-hidden">
            {/* Top Google Branding Strip */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-red-500 to-yellow-500"></div>
            
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center shadow-xs">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              
              <div>
                <h3 className="text-xl font-heading font-black text-slate-900 tracking-tight">
                  ACCESO CON GOOGLE
                </h3>
                <p className="text-slate-500 text-xs mt-1 max-w-xs leading-relaxed">
                  Para poder finalizar tu comanda, por favor identifícate seleccionando una cuenta rápida o ingresando tus datos:
                </p>
              </div>
            </div>

            {/* Account Quick Selectors */}
            <div className="mt-5 space-y-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block pb-1">
                Elegir tu cuenta en 1 Click:
              </span>
              
              {[
                { name: 'Verónica Castillo', email: 'vero.castillo22@gmail.com', picture: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Veronica' },
                { name: 'Carlos Mendoza', email: 'carlos.mendoza.dev@gmail.com', picture: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Carlos' },
                { name: 'Sofía Luna', email: 'sofia.luna.foodie@gmail.com', picture: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sofia' }
              ].map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => {
                    onLoginGoogle(account);
                    setShowGoogleLoginModal(false);
                    setLoginError('');
                  }}
                  className="w-full p-3 bg-slate-50 hover:bg-orange-50/40 border border-slate-250 hover:border-orange-300 rounded-2xl flex items-center space-x-3 transition-all cursor-pointer text-left group"
                >
                  <img
                    src={account.picture}
                    alt={account.name}
                    className="w-8 h-8 rounded-full border border-slate-205 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-800 group-hover:text-orange-600 transition-colors truncate leading-tight">
                      {account.name}
                    </p>
                    <p className="text-[10px] font-mono text-slate-400 truncate mt-0.5">
                      {account.email}
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-orange-600 transition-colors">
                    Entrar →
                  </span>
                </button>
              ))}
            </div>

            {/* Custom Input Form Divider */}
            <div className="relative my-4 flex py-1 items-center">
              <div className="flex-grow border-t border-slate-100"></div>
              <span className="flex-shrink mx-3 text-[10px] font-mono font-bold uppercase text-slate-400">O escribe tu perfil</span>
              <div className="flex-grow border-t border-slate-100"></div>
            </div>

            {/* Custom profile selectors */}
            <form onSubmit={(e) => {
              e.preventDefault();
              if (!customName.trim() || !customEmail.trim()) {
                setLoginError('Ingresa tu nombre y correo por favor.');
                return;
              }
              if (!customEmail.includes('@')) {
                setLoginError('Por favor ingresa un correo electrónico de Google válido.');
                return;
              }
              onLoginGoogle({
                name: customName,
                email: customEmail,
                picture: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(customName)}`
              });
              setShowGoogleLoginModal(false);
              setLoginError('');
              setCustomName('');
              setCustomEmail('');
            }} className="space-y-3">
              <div>
                <input
                  type="text"
                  placeholder="Tu Nombre Completo"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 bg-white"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Tu Gmail (Ej: spreen@gmail.com)"
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 bg-white"
                />
              </div>

              {loginError && (
                <p className="text-[10px] font-bold text-red-600 text-center">
                  ⚠️ {loginError}
                </p>
              )}

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowGoogleLoginModal(false);
                    setLoginError('');
                  }}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-550 font-heading font-black text-xs uppercase tracking-wide hover:bg-slate-50 transition-colors cursor-pointer text-center"
                >
                  Regresar
                </button>
                <button
                  type="submit"
                  className="flex-1.5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-heading font-black text-xs uppercase tracking-wide transition-all cursor-pointer text-center shadow-sm"
                >
                  Confirmar Google
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
