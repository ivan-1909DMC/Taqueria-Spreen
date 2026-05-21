import { useState, useRef, useEffect, FormEvent } from 'react';
import { UserRole } from '../types';
import { ShieldCheck, User, ChefHat, Lock, ArrowLeft } from 'lucide-react';
import SpreenLogo from './SpreenLogo';

interface RoleSelectorProps {
  onSelectRole: (role: UserRole) => void;
}

export default function RoleSelector({ onSelectRole }: RoleSelectorProps) {
  const [showPasswordScreen, setShowPasswordScreen] = useState(false);
  const [pendingRole, setPendingRole] = useState<UserRole>(null);
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus the input helper when password screen is active
  useEffect(() => {
    if (showPasswordScreen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showPasswordScreen]);

  const triggerPasswordScreen = (role: UserRole) => {
    setPendingRole(role);
    setShowPasswordScreen(true);
    setPassword('');
    setErrorMsg('');
  };

  const handlePasswordSubmit = (e?: FormEvent) => {
    if (e) e.preventDefault();
    
    if (password === '0419') {
      if (pendingRole) {
        onSelectRole(pendingRole);
      }
    } else {
      setErrorMsg('Contraseña incorrecta. Acceso denegado.');
      setPassword('');
      // Vibrate if browser supports it
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(200);
      }
    }
  };

  const handleInputChange = (val: string) => {
    setErrorMsg('');
    // Strip non-digits and cap at 4 digits for convenience
    const cleaned = val.replace(/\D/g, '').slice(0, 4);
    setPassword(cleaned);

    // Auto-submit if completed 4 digits
    if (cleaned === '0419') {
      if (pendingRole) {
        onSelectRole(pendingRole);
      }
    } else if (cleaned.length === 4) {
      setErrorMsg('Contraseña incorrecta. Acceso denegado.');
      setPassword('');
    }
  };

  const handleKeypadPress = (num: string) => {
    const nextVal = password + num;
    handleInputChange(nextVal);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-200 text-slate-800">
        
        {/* Banner with high-contrast geometric style */}
        <div className="bg-slate-50 border-b border-slate-200 px-8 py-10 text-center relative flex flex-col items-center justify-center">
          <div className="absolute top-4 right-4 text-[10px] font-mono font-bold text-slate-400 tracking-wider">EST. 2026</div>
          <div className="mb-4">
            <SpreenLogo size={80} highlighted={true} />
          </div>
          <h1 className="text-3xl font-heading font-black tracking-tight text-slate-900 uppercase">
            Tacos Spreen
          </h1>
          <p className="mt-2 text-slate-500 text-sm font-medium">
            {showPasswordScreen 
              ? 'Área Restringida: Confirmación de Acceso'
              : 'Por favor, selecciona tu modo de acceso en español para continuar'
            }
          </p>
        </div>

        {/* Dynamic content container */}
        <div className="p-8">
          {!showPasswordScreen ? (
            /* Roles grid exactly corresponding to the Geometric Balance design */
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Cliente Option Card */}
                <button
                  id="role-btn-cliente"
                  onClick={() => onSelectRole('cliente')}
                  className="group flex flex-col items-center p-6 bg-slate-50 border border-slate-200 rounded-2xl hover:border-orange-500 hover:bg-orange-50/50 transition-all duration-200 shadow-sm cursor-pointer"
                >
                  <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-600 text-orange-600 group-hover:text-white transition-all">
                    <User size={24} />
                  </div>
                  <span className="font-heading font-black uppercase text-sm tracking-wide text-slate-800">
                    Cliente
                  </span>
                  <p className="text-center text-[11px] text-slate-500 mt-2 leading-relaxed">
                    Ver el menú, elegir tacos y bebidas, y enviar el pedido.
                  </p>
                </button>

                {/* Empleado Option Card */}
                <button
                  id="role-btn-empleado"
                  onClick={() => triggerPasswordScreen('empleado')}
                  className="group flex flex-col items-center p-6 bg-slate-50 border border-slate-200 rounded-2xl hover:border-orange-500 hover:bg-orange-50/50 transition-all duration-200 shadow-sm cursor-pointer"
                >
                  <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-600 text-blue-600 group-hover:text-white transition-all">
                    <ChefHat size={24} />
                  </div>
                  <span className="font-heading font-black uppercase text-sm tracking-wide text-slate-800">
                    Empleado
                  </span>
                  <p className="text-center text-[11px] text-slate-500 mt-2 leading-relaxed">
                    Ver comanda en parrilla, preparar comida y surtir stock.
                  </p>
                </button>

                {/* Administrador Option Card (Trigger password check) */}
                <button
                  id="role-btn-administrador"
                  onClick={() => triggerPasswordScreen('administrador')}
                  className="group flex flex-col items-center p-6 bg-slate-50 border border-slate-200 rounded-2xl hover:border-orange-500 hover:bg-orange-50/50 transition-all duration-200 shadow-sm cursor-pointer"
                >
                  <div className="w-14 h-14 bg-slate-200 rounded-full flex items-center justify-center mb-4 group-hover:bg-slate-800 text-slate-800 group-hover:text-white transition-all">
                    <ShieldCheck size={24} />
                  </div>
                  <span className="font-heading font-black uppercase text-sm tracking-wide text-slate-800">
                    Admin
                  </span>
                  <p className="text-center text-[11px] text-slate-500 mt-2 leading-relaxed">
                    Revisar tickets, reportes reales de inventario y catálogo.
                  </p>
                </button>

              </div>
            </div>
          ) : (
            /* Locked Password Screen with minimalist beautiful input + keypad */
            <div className="max-w-md mx-auto space-y-6">
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-12 h-12 bg-red-50 text-orange-600 border border-orange-100 rounded-full flex items-center justify-center">
                  <Lock size={20} />
                </div>
                <h3 className="text-lg font-heading font-black uppercase tracking-tight text-slate-900">
                  Ingresar Contraseña
                </h3>
                <p className="text-xs text-slate-500">
                  Introduce el PIN de 4 dígitos para identificarte como {pendingRole === 'empleado' ? 'Empleado' : 'Administrador'}.
                </p>
              </div>

              {/* Masked Dots Password Representation */}
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div className="flex justify-center gap-3">
                  {[0, 1, 2, 3].map((index) => (
                    <div
                      key={index}
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center text-lg font-mono font-bold transition-all duration-150 ${
                        password.length > index
                          ? 'border-orange-500 bg-orange-50 text-orange-600 scale-105'
                          : 'border-slate-200 bg-slate-50/50 text-slate-400'
                      }`}
                    >
                      {password.length > index ? '●' : ''}
                    </div>
                  ))}
                </div>

                {/* Hidden input to receive keyboard presses / work nicely with autofill and mobile keyboards */}
                <input
                  ref={inputRef}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={password}
                  onChange={(e) => handleInputChange(e.target.value)}
                  className="sr-only"
                  placeholder="0419"
                  maxLength={4}
                  autoComplete="off"
                />

                {errorMsg && (
                  <p className="text-center text-xs font-semibold text-red-600 animate-pulse">
                    ⚠️ {errorMsg}
                  </p>
                )}

                {/* Sleek Numeric Helper Tactile Grid */}
                <div className="grid grid-cols-3 gap-2.5 max-w-[280px] mx-auto pt-2">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => handleKeypadPress(num)}
                      className="h-12 rounded-xl bg-slate-50 border border-slate-200 font-heading font-black text-slate-700 hover:bg-slate-100 active:bg-slate-205 active:scale-95 transition-all text-sm cursor-pointer"
                    >
                      {num}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setShowPasswordScreen(false)}
                    className="flex items-center justify-center gap-1 text-[11px] font-mono font-semibold uppercase text-slate-400 hover:text-slate-600 active:scale-95 transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={12} />
                    <span>Atrás</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleKeypadPress('0')}
                    className="h-12 rounded-xl bg-slate-50 border border-slate-200 font-heading font-black text-slate-700 hover:bg-slate-100 active:bg-slate-205 active:scale-95 transition-all text-sm cursor-pointer"
                  >
                    0
                  </button>
                  <button
                    type="button"
                    onClick={() => handleInputChange(password.slice(0, -1))}
                    className="flex items-center justify-center text-[11px] font-mono font-semibold uppercase text-slate-400 hover:text-slate-600 active:scale-95 transition-colors cursor-pointer"
                  >
                    Borrar
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        <div className="bg-slate-50 px-8 py-4 border-t border-slate-200 text-center text-[11px] text-slate-400">
          * Para cambiar de rol o volver a mostrar este menú interactivo, utiliza el botón "Cambiar Rol" de la cabecera.
        </div>
      </div>
    </div>
  );
}

