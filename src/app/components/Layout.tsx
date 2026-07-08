import { NavLink, Outlet } from "react-router";
import { ShieldAlert, Activity, ShieldCheck, User, Users, UserPlus } from "lucide-react";

export function Layout() {
  return (
    <div className="flex h-screen w-full bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* Left Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shadow-xl z-10 flex-shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <ShieldCheck className="w-6 h-6 text-indigo-400 mr-2" />
          <span className="font-semibold text-white tracking-wide uppercase text-sm">FraudOps Pro</span>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <ShieldAlert className="w-5 h-5 mr-3" />
            Alertas
          </NavLink>
          <NavLink
            to="/simulador"
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <Activity className="w-5 h-5 mr-3" />
            Simulador VRM
          </NavLink>
          
          <div className="pt-4 pb-1">
            <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Gestión Administrativa
            </p>
          </div>
          
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <Users className="w-5 h-5 mr-3" />
            Visión Global
          </NavLink>
          
          <NavLink
            to="/admin/nuevo"
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <UserPlus className="w-5 h-5 mr-3" />
            Nuevo Analista
          </NavLink>
          <div className="pt-4 pb-1">
            <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              SecOps & Cumplimiento
            </p>
          </div>
          
          <NavLink
            to="/auditoria"
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <ShieldCheck className="w-5 h-5 mr-3" />
            Auditoría y Salud
          </NavLink>
        </nav>


        
        <div className="p-4 border-t border-slate-800 text-xs text-slate-500">
          v2.4.1-enterprise
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm flex-shrink-0">
          <div className="flex items-center space-x-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
            <span className="text-sm font-medium text-slate-600">
              Conexión Core: Segura (Air-Gapped)
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex flex-col text-right">
              <span className="text-sm font-semibold text-slate-800">Analista de Fraude</span>
              <span className="text-xs text-slate-500">ID: ANL-8472</span>
            </div>
            <div className="h-9 w-9 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200">
              <User className="w-5 h-5 text-slate-600" />
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-auto bg-slate-50 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
