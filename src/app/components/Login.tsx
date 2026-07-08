import { useNavigate } from "react-router";
import { ShieldCheck, Lock, Building, ArrowRight } from "lucide-react";

export function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login and redirect to the dashboard
    navigate("/");
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-50 font-sans">
      {/* Left side: Branding / Enterprise Info */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 text-white flex-col justify-between p-12 relative overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
          <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-indigo-600 blur-[120px]"></div>
          <div className="absolute bottom-[10%] -right-[20%] w-[60%] h-[60%] rounded-full bg-emerald-600 blur-[100px]"></div>
        </div>

        <div className="z-10 flex items-center space-x-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight">FraudOps Pro</span>
        </div>

        <div className="z-10 max-w-lg">
          <h1 className="text-4xl font-semibold leading-tight mb-6">
            Inteligencia y control centralizado para la prevención de fraude.
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            Plataforma de grado empresarial para la detección de anomalías, backtesting de reglas y monitoreo de salud del portafolio en tiempo real.
          </p>
          
          <div className="flex items-center space-x-4 text-sm font-medium text-slate-300 bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 backdrop-blur-sm w-max">
            <div className="flex items-center">
              <div className="h-2 w-2 rounded-full bg-emerald-400 mr-2 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
              Infraestructura Core Conectada
            </div>
            <div className="w-px h-4 bg-slate-600"></div>
            <div>Certificación PCI-DSS Nivel 1</div>
          </div>
        </div>

        <div className="z-10 text-sm text-slate-500">
          &copy; 2026 Prevención de Riesgos Corporativos. Todos los derechos reservados.
        </div>
      </div>

      {/* Right side: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white shadow-[-20px_0_40px_rgba(0,0,0,0.02)] z-10">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Iniciar Sesión</h2>
            <p className="mt-2 text-sm text-slate-500">
              Acceso restringido a personal autorizado de prevención de fraude.
            </p>
          </div>

          <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            <div className="space-y-4">
              <div>
                <label htmlFor="corp-id" className="block text-sm font-medium text-slate-700">
                  ID Corporativo / Email
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Building className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="corp-id"
                    name="corp-id"
                    type="text"
                    required
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-50 focus:bg-white transition-colors"
                    placeholder="ej. anl-8472@empresa.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                  Contraseña de Seguridad
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-50 focus:bg-white transition-colors"
                    placeholder="••••••••••••"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-700">
                  Recordar credenciales
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">
                  ¿Problemas con SSO?
                </a>
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-2.5 px-4 border border-transparent text-sm font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-sm transition-all"
              >
                Autenticar de Forma Segura
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            <div className="mt-6 border-t border-slate-200 pt-6">
              <div className="bg-slate-50 rounded-lg p-4 flex items-start space-x-3 border border-slate-200">
                <Lock className="h-5 w-5 text-slate-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-slate-500 leading-relaxed">
                  Este sistema contiene información financiera confidencial. Todo acceso es registrado y monitoreado. El uso no autorizado será reportado a las autoridades correspondientes.
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
