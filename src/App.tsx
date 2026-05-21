import { useState, useEffect } from 'react';
import { Product, InventoryItem, OrderTicket, CartItem, UserRole, OrderStatus, GoogleUser } from './types';
import { INITIAL_PRODUCTS, INITIAL_INVENTORY } from './data/initialData';
import Confetti from './components/Confetti';
import RoleSelector from './components/RoleSelector';
import ClientView from './components/ClientView';
import AdminView from './components/AdminView';
import EmployeeView from './components/EmployeeView';
import GoogleSignInGate from './components/GoogleSignInGate';
import SpreenLogo from './components/SpreenLogo';
import { RefreshCw, MapPin, Award, LogOut } from 'lucide-react';

export default function App() {
  // Persistence key helpers
  const LOCAL_STORAGE_PRODUCTS = 'taqueria_products_v1';
  const LOCAL_STORAGE_INVENTORY = 'taqueria_inventory_v1';
  const LOCAL_STORAGE_TICKETS = 'taqueria_tickets_v1';
  const LOCAL_STORAGE_ROLE = 'taqueria_role_v1';
  const LOCAL_STORAGE_GOOGLE_USER = 'taqueria_google_user_v1';

  // 1. Core shared States
  const [products, setProducts] = useState<Product[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [tickets, setTickets] = useState<OrderTicket[]>([]);
  
  // Role selector is shown if userRole is null
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [googleUser, setGoogleUser] = useState<GoogleUser | null>(null);
  const [confettiActive, setConfettiActive] = useState(false);

  // 2. Load initially from localStorage or fallback to defaults
  useEffect(() => {
    const savedProducts = localStorage.getItem(LOCAL_STORAGE_PRODUCTS);
    const savedInventory = localStorage.getItem(LOCAL_STORAGE_INVENTORY);
    const savedTickets = localStorage.getItem(LOCAL_STORAGE_TICKETS);
    const savedRole = localStorage.getItem(LOCAL_STORAGE_ROLE);
    const savedGoogleUser = localStorage.getItem(LOCAL_STORAGE_GOOGLE_USER);

    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(INITIAL_PRODUCTS);
    }

    if (savedInventory) {
      setInventory(JSON.parse(savedInventory));
    } else {
      setInventory(INITIAL_INVENTORY);
    }

    if (savedTickets) {
      setTickets(JSON.parse(savedTickets));
    } else {
      setTickets([]);
    }

    // Load selected role. If none, keep null
    if (savedRole) {
      setUserRole(JSON.parse(savedRole) as UserRole);
    }

    // Load google user
    if (savedGoogleUser) {
      setGoogleUser(JSON.parse(savedGoogleUser) as GoogleUser);
    }
  }, []);

  // 3. Sync state changes to localStorage
  const syncProductsToStorage = (updatedList: Product[]) => {
    setProducts(updatedList);
    localStorage.setItem(LOCAL_STORAGE_PRODUCTS, JSON.stringify(updatedList));
  };

  const syncInventoryToStorage = (updatedInv: InventoryItem[]) => {
    setInventory(updatedInv);
    localStorage.setItem(LOCAL_STORAGE_INVENTORY, JSON.stringify(updatedInv));
  };

  const syncTicketsToStorage = (updatedTk: OrderTicket[]) => {
    setTickets(updatedTk);
    localStorage.setItem(LOCAL_STORAGE_TICKETS, JSON.stringify(updatedTk));
  };

  // 4. State updates handlers
  
  // User selects role (disappears menu till page reload/reset)
  const handleSelectRole = (role: UserRole) => {
    setUserRole(role);
    localStorage.setItem(LOCAL_STORAGE_ROLE, JSON.stringify(role));
  };

  const handleLoginGoogle = (user: GoogleUser) => {
    setGoogleUser(user);
    localStorage.setItem(LOCAL_STORAGE_GOOGLE_USER, JSON.stringify(user));
  };

  const handleLogoutGoogle = () => {
    setGoogleUser(null);
    localStorage.removeItem(LOCAL_STORAGE_GOOGLE_USER);
  };

  // Perform a browser reloading or reset state helper
  const handleSystemResetAndReload = () => {
    localStorage.removeItem(LOCAL_STORAGE_ROLE);
    window.location.reload();
  };

  // Wipe simulation state completely to default demo values
  const handleWipeAllToDefault = () => {
    if (confirm('¿Deseas reiniciar toda la base de datos de la taquería al estado original? Se limpiarán tus tacos agregados e inventarios.')) {
      localStorage.removeItem(LOCAL_STORAGE_PRODUCTS);
      localStorage.removeItem(LOCAL_STORAGE_INVENTORY);
      localStorage.removeItem(LOCAL_STORAGE_TICKETS);
      localStorage.removeItem(LOCAL_STORAGE_ROLE);
      localStorage.removeItem(LOCAL_STORAGE_GOOGLE_USER);
      window.location.reload();
    }
  };

  // Client places order -> deduct inventory and logs the OrderTicket
  const handlePlaceOrder = (
    cartItems: CartItem[],
    paymentMethod: 'efectivo' | 'tarjeta',
    customerName?: string,
    customerEmail?: string
  ) => {
    // A. Deduct exact stock items
    const updatedInventory = inventory.map(invItem => {
      const purchasedCartItem = cartItems.find(it => it.product.id === invItem.productId);
      if (purchasedCartItem) {
        const calculatedStock = Math.max(0, invItem.stock - purchasedCartItem.quantity);
        return {
          ...invItem,
          stock: calculatedStock,
          refillNeeded: calculatedStock === 0
        };
      }
      return invItem;
    });

    syncInventoryToStorage(updatedInventory);

    // B. Build the order ticket
    const ticketNum = 'TK-' + Math.floor(1000 + Math.random() * 9000);
    const newTicket: OrderTicket = {
      id: `tk-${Date.now()}`,
      ticketNumber: ticketNum,
      items: cartItems.map(it => ({
        product: it.product,
        quantity: it.quantity
      })),
      totalPrice: cartItems.reduce((sum, it) => sum + it.product.price * it.quantity, 0),
      timestamp: new Date().toISOString(),
      status: 'pendiente',
      paymentMethod,
      customerName,
      customerEmail
    };

    const updatedTickets = [newTicket, ...tickets];
    syncTicketsToStorage(updatedTickets);
  };

  // Admin / Employee updates ticket status (Pendiente -> Preparando -> Entregado)
  const handleUpdateTicketStatus = (ticketId: string, currentStatus: OrderStatus) => {
    const updatedTickets = tickets.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          status: currentStatus
        };
      }
      return t;
    });
    syncTicketsToStorage(updatedTickets);
  };

  // Admin adds a product (creates Product and corresponding InventoryItem at the same time!)
  const handleAddProduct = (newProduct: Product, initialStock: number) => {
    const updatedProducts = [newProduct, ...products];
    syncProductsToStorage(updatedProducts);

    const newInventoryItem: InventoryItem = {
      productId: newProduct.id,
      stock: initialStock,
      maxStock: initialStock * 2,
      refillNeeded: initialStock === 0
    };
    
    const updatedInventory = [newInventoryItem, ...inventory];
    syncInventoryToStorage(updatedInventory);
  };

  // Refill/change stock counts
  const handleUpdateStock = (productId: string, newStockVal: number) => {
    const updatedInv = inventory.map(item => {
      if (item.productId === productId) {
        const finalStock = Math.max(0, newStockVal);
        return {
          ...item,
          stock: finalStock,
          refillNeeded: finalStock === 0
        };
      }
      return item;
    });
    syncInventoryToStorage(updatedInv);
  };

  // Admin deletes product from list
  const handleDeleteProduct = (productId: string) => {
    const updatedProds = products.filter(p => p.id !== productId);
    syncProductsToStorage(updatedProds);

    const updatedInv = inventory.filter(i => i.productId !== productId);
    syncInventoryToStorage(updatedInv);
  };

  // Clear ticket list logs
  const handleClearTickets = () => {
    syncTicketsToStorage([]);
  };

  if (!googleUser) {
    return <GoogleSignInGate onLogin={handleLoginGoogle} />;
  }

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-neutral-100 flex flex-col font-sans selection:bg-amber-500 selection:text-black antialiased">
      
      {/* Dynamic Confetti Element overlay */}
      <Confetti 
        active={confettiActive} 
        onComplete={() => setConfettiActive(false)} 
      />

      {/* Role Selector Fullscreen overlay if none selected - disappears completely on selection */}
      {userRole === null && (
        <RoleSelector onSelectRole={handleSelectRole} />
      )}

      {/* Primary Taquería Global Navbar */}
      <header className="border-b border-neutral-800 bg-[#121212]/95 backdrop-blur-md sticky top-0 z-40 px-4 md:px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center space-x-3 text-center sm:text-left">
            <SpreenLogo size={42} highlighted={true} />
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-heading font-black tracking-tight text-white uppercase sm:text-2xl">
                  Tacos Spreen
                </h1>
                <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full font-mono font-bold uppercase">
                  Spreen Premium
                </span>
              </div>
              <p className="text-[10px] text-neutral-400 font-medium flex items-center justify-center sm:justify-start gap-1">
                <MapPin size={11} className="text-amber-500" />
                <span>Un pedazo del paraíso en cada bocado • 2026</span>
              </p>
            </div>
          </div>

          {/* Connected state indicators and simulator reset panel */}
          <div className="flex items-center space-x-3 shrink-0 flex-wrap justify-center">
            {googleUser && (
              <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-2xl p-1 px-2.5 space-x-2 shrink-0">
                <img
                  src={googleUser.picture}
                  alt={googleUser.name}
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 rounded-full border border-neutral-700 bg-neutral-800 shrink-0 animate-fade-in"
                />
                <div className="text-left hidden xs:block">
                  <p className="text-[9px] font-bold text-white truncate max-w-[100px] leading-tight">
                    {googleUser.name}
                  </p>
                  <p className="text-[7.5px] font-mono text-neutral-400 truncate max-w-[100px] leading-none">
                    {googleUser.email}
                  </p>
                </div>
                <button
                  id="header-btn-logout-google"
                  type="button"
                  onClick={handleLogoutGoogle}
                  className="p-1 text-neutral-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer ml-1"
                  title="Cerrar sesión de Google"
                >
                  <LogOut size={11} />
                </button>
              </div>
            )}

            {userRole && (
              <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-2xl p-1.5 px-3 space-x-2.5">
                <span className="text-[10px] text-neutral-400 font-mono">Modo:</span>
                <span className="text-xs font-heading font-extrabold capitalize text-white flex items-center gap-1.5">
                  {userRole === 'cliente' && '🌮 Cliente'}
                  {userRole === 'administrador' && '🔑 Administrador'}
                  {userRole === 'empleado' && '👨‍🍳 Empleado'}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            )}

            {/* Toggle Simulator Access via Reload, matching request perfectly */}
            <button
              onClick={handleSystemResetAndReload}
              className="px-3.5 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-mono text-[10px] font-bold uppercase rounded-xl border border-neutral-700 flex items-center gap-1 transition-all cursor-pointer"
              title="Permite volver a elegir tu puesto/rol"
            >
              <RefreshCw size={11} />
              <span>Cambiar Rol</span>
            </button>
          </div>

        </div>
      </header>

      {/* Primary Application Workspace */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8">
        {userRole === 'cliente' && (
          <ClientView
            products={products}
            inventory={inventory}
            onPlaceOrder={handlePlaceOrder}
            triggerConfetti={() => setConfettiActive(true)}
            googleUser={googleUser}
            onLoginGoogle={handleLoginGoogle}
            onLogoutGoogle={handleLogoutGoogle}
          />
        )}

        {userRole === 'administrador' && (
          <AdminView
            products={products}
            inventory={inventory}
            tickets={tickets}
            onAddProduct={handleAddProduct}
            onUpdateStock={handleUpdateStock}
            onDeleteProduct={handleDeleteProduct}
            onClearTickets={handleClearTickets}
          />
        )}

        {userRole === 'empleado' && (
          <EmployeeView
            products={products}
            inventory={inventory}
            tickets={tickets}
            onUpdateTicketStatus={handleUpdateTicketStatus}
            onUpdateStock={handleUpdateStock}
          />
        )}
      </main>

      {/* Universal Footer */}
      <footer className="border-t border-neutral-800 bg-[#0a0a0a] py-8 px-4 text-center text-xs text-neutral-500 space-y-3 mt-12">
        <div className="flex items-center justify-center space-x-2 text-neutral-400 max-w-md mx-auto">
          <Award size={14} className="text-amber-500" />
          <p className="font-mono">Hecho con pasión premium mexicana • 100% Sabor Real</p>
        </div>
        <p className="max-w-xl mx-auto leading-relaxed text-[11px] text-neutral-500">
          La base de datos se almacena localmente en esta pestaña. Si un cliente pide o cambia niveles de inventario, se verá reflejado inmediatamente cuando cambies de rol (haciendo clic en "Cambiar Rol" o recargando la página).
        </p>

        <div className="pt-2">
          <button
            onClick={handleWipeAllToDefault}
            className="text-[10px] font-mono text-red-500/70 hover:text-red-400 hover:underline hover:bg-red-950/20 px-3 py-1.5 rounded-xl cursor-pointer"
          >
            ⚠ Limpiar simulación y reestablecer menú original (Reinicio total)
          </button>
        </div>
      </footer>

    </div>
  );
}
