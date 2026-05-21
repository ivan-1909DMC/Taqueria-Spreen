import { useState, FormEvent } from 'react';
import { GoogleUser } from '../types';
import { LogIn, UserPlus, Sparkles, AlertCircle, Info, HelpCircle } from 'lucide-react';
import SpreenLogo from './SpreenLogo';

interface GoogleSignInGateProps {
  onLogin: (user: GoogleUser) => void;
}

export default function GoogleSignInGate({ onLogin }: GoogleSignInGateProps) {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  
  // Custom Registration Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Preloaded mock Google accounts for instantaneous 1-click authentication
  const mockAccounts: GoogleUser[] = [
    {
      name: 'Verónica Castillo',
      email: 'vero.castillo22@gmail.com',
      picture: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Veronica'
    },
    {
      name: 'Carlos Mendoza',
      email: 'carlos.mendoza.dev@gmail.com',
      picture: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Carlos'
    },
    {
      name: 'Sofía Luna',
      email: 'sofia.luna.foodie@gmail.com',
      picture: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sofia'
    }
  ];

  const handleSelectQuickAccount = (account: GoogleUser) => {
    setLoading(true);
    // Simulate short delightful authentic SSO spinner
    setTimeout(() => {
      onLogin(account);
      setLoading(false);
    }, 850);
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Por favor, ingresa tu nombre completo.');
      return;
    }

    if (!email.trim()) {
      setErrorMsg('Por favor, ingresa tu correo electrónico.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMsg('Por favor, ingresa un correo electrónico válido (ejemplo@gmail.com).');
      return;
    }

    setLoading(true);
    
    // Create custom avatar based on DiceBear avatar dynamically using user's name
    const customPicture = `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name.trim())}`;
    
    setTimeout(() => {
      onLogin({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        picture: customPicture
      });
      setLoading(false);
    }, 1100);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#080808] p-4 font-sans text-slate-800">
      
      {/* Background Decorative Ambient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
      
      {/* Interactive Authentication Container */}
      <div className="w-full max-w-lg bg-white rounded-[32px] overflow-hidden border border-slate-200/80 shadow-2xl relative flex flex-col justify-between">
        
        {/* Authentic Top Google Multi-colored progress line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 flex">
          <div className="flex-1 bg-[#4285F4]"></div>
          <div className="flex-1 bg-[#EA4335]"></div>
          <div className="flex-1 bg-[#FBBC05]"></div>
          <div className="flex-1 bg-[#34A853]"></div>
        </div>

        {/* Content Area */}
        <div className="p-8 md:p-10">
          
          {/* Header branding block */}
          <div className="flex flex-col items-center text-center space-y-4 mb-8">
            <div className="relative group flex items-center justify-center">
              <SpreenLogo size={72} highlighted={true} />
              <div className="absolute -bottom-1 -right-1 bg-black text-amber-400 px-1.5 py-0.5 rounded-lg text-[9px] font-mono leading-none font-black uppercase border border-slate-800 shadow-lg">
                SPREEN
              </div>
            </div>
            
            <div>
              <h2 className="text-2xl font-heading font-black text-slate-900 tracking-tight uppercase">
                Tacos Spreen
              </h2>
              <p className="text-slate-500 text-xs font-medium mt-1 leading-relaxed max-w-sm mx-auto">
                Para ingresar a la aplicación es necesario iniciar sesión o darte de alta de manera segura con tu cuenta de Google.
              </p>
            </div>
          </div>

          {/* Tab Selection */}
          <div className="flex p-1 bg-slate-100 rounded-2xl mb-6">
            <button
              id="google-tab-login"
              type="button"
              onClick={() => { setTab('login'); setErrorMsg(''); }}
              className={`flex-1 py-2.5 rounded-xl text-center text-xs font-heading font-black uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                tab === 'login'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <LogIn size={13} className="text-orange-600" />
              <span>Cuentas Google</span>
            </button>
            <button
              id="google-tab-register"
              type="button"
              onClick={() => { setTab('register'); setErrorMsg(''); }}
              className={`flex-1 py-2.5 rounded-xl text-center text-xs font-heading font-black uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                tab === 'register'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <UserPlus size={13} className="text-orange-600" />
              <span>Nuevo Registro</span>
            </button>
          </div>

          {loading ? (
            /* Delightful high contrast spinner screen while loading simulation */
            <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <span className="absolute inset-0 border-4 border-slate-100 rounded-full"></span>
                <span className="absolute inset-0 border-4 border-orange-600 rounded-full border-t-transparent animate-spin"></span>
              </div>
              <div>
                <p className="text-xs font-heading font-black text-slate-900 uppercase tracking-widest animate-pulse">
                  Conectando con Google...
                </p>
                <p className="text-[10px] text-slate-400 font-mono mt-1">
                  Verificando credenciales seguras
                </p>
              </div>
            </div>
          ) : tab === 'login' ? (
            /* Authentic SSO Quick Selection */
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                  Selecciona una cuenta guardada:
                </span>
                <span className="inline-flex items-center text-[10px] bg-slate-50 border border-slate-200 rounded-md px-1 py-0.5 font-mono text-slate-400">
                  ⚡ 1-Click
                </span>
              </div>

              <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                {mockAccounts.map((account) => (
                  <button
                    key={account.email}
                    id={`google-sso-account-${account.email.replace(/[@.]/g, '-')}`}
                    type="button"
                    onClick={() => handleSelectQuickAccount(account)}
                    className="w-full p-3.5 bg-slate-50 hover:bg-orange-50/40 border border-slate-200 hover:border-orange-300 rounded-[20px] flex items-center space-x-3 transition-all cursor-pointer text-left group active:scale-[0.98]"
                  >
                    <img
                      src={account.picture}
                      alt={account.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full border-2 border-white shadow-xs shrink-0 bg-white"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-800 group-hover:text-orange-600 transition-colors truncate leading-tight">
                        {account.name}
                      </p>
                      <p className="text-[10px] font-mono text-slate-400 truncate mt-0.5">
                        {account.email}
                      </p>
                    </div>
                    <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:bg-orange-600 group-hover:border-orange-600 transition-all shadow-xs">
                      <span className="text-[10px] text-slate-400 group-hover:text-white font-bold">
                        →
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Secure Google authentication warning tip */}
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-start space-x-2 text-[10px] text-slate-500 leading-normal">
                <Info size={14} className="text-orange-600 shrink-0 mt-0.5" />
                <p>
                  Esto simula el comportamiento real de un inicio de sesión federado de Google OAuth, permitiendo que la cocina y administración te identifiquen por tu nombre y correo.
                </p>
              </div>
            </div>
          ) : (
            /* Register custom user profile simulated profile generator */
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                  Nombre Completo:
                </label>
                <input
                  id="reg-google-name"
                  type="text"
                  placeholder="Ej: Juan Pérez"
                  value={name}
                  onChange={(e) => { setName(e.target.value); setErrorMsg(''); }}
                  className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-slate-800 focus:outline-none focus:border-orange-500 focus:bg-white transition-all placeholder:text-slate-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                  Tu Correo Electrónico:
                </label>
                <input
                  id="reg-google-email"
                  type="email"
                  placeholder="Ej: juan.perez@gmail.com"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrorMsg(''); }}
                  className="w-full text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-slate-800 focus:outline-none focus:border-orange-500 focus:bg-white transition-all placeholder:text-slate-450"
                />
              </div>

              {errorMsg && (
                <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-center space-x-2 text-[11px] font-semibold text-red-700 animate-pulse">
                  <AlertCircle size={14} className="shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                id="btn-register-google-submit"
                type="submit"
                className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-heading font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2 active:scale-98 shadow-sm"
              >
                <Sparkles size={13} className="text-amber-400" />
                <span>Registrarme con Google</span>
              </button>

              <div className="text-[10px] text-slate-400 text-center leading-normal">
                Al registrarte, generaremos automáticamente un avatar oficial interactivo para tu cuenta de taco comensal.
              </div>
            </form>
          )}

        </div>

        {/* Brand Footnotes */}
        <div className="bg-slate-50 px-8 py-5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1">
            <HelpCircle size={12} className="text-slate-300" />
            <span>ID de Aplicación: premium_sso</span>
          </span>
          <span className="font-mono font-bold text-orange-600">
            ★ TACOS SPREEN ★
          </span>
        </div>

      </div>
    </div>
  );
}
