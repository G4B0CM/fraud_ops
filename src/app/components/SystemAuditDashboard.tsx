import { ShieldCheck, Activity, ShieldAlert, Users, UserPlus, Server, Clock, Database, CheckCircle2, XCircle, ChevronRight, User } from "lucide-react";
import { NavLink } from "react-router";

const AUDIT_LOGS = [
  { id: "LOG-001", timestamp: "2026-07-08 14:32:01", analystId: "ANL-8472", anomalyId: "ANM-29381", thresholds: "Monto > $500 → Monto > $650", decision: "Regla Aprobada" },
  { id: "LOG-002", timestamp: "2026-07-08 14:15:44", analystId: "ANL-9021", anomalyId: "ANM-29383", thresholds: "Velocidad > 3 → Velocidad > 5", decision: "Regla Descartada" },
  { id: "LOG-003", timestamp: "2026-07-08 13:55:30", analystId: "ANL-8472", anomalyId: "ANM-29385", thresholds: "MCC = 5411 → N/A", decision: "Regla Aprobada" },
  { id: "LOG-004", timestamp: "2026-07-08 13:10:05", analystId: "ANL-3349", anomalyId: "ANM-29310", thresholds: "Geolocalización: Distancia > 50km", decision: "Regla Aprobada" },
  { id: "LOG-005", timestamp: "2026-07-08 11:42:11", analystId: "ANL-9021", anomalyId: "ANM-29288", thresholds: "N/A (Sin cambios)", decision: "Regla Descartada" },
  { id: "LOG-006", timestamp: "2026-07-08 10:20:00", analystId: "ANL-3349", anomalyId: "ANM-29201", thresholds: "IP Riesgo > High → Critical", decision: "Regla Aprobada" },
];

export function SystemAuditDashboard() {
  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-300 font-sans overflow-hidden selection:bg-indigo-500/30">
      {/* Left Sidebar (Dark Mode matching FraudOps Pro) */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col z-10 flex-shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-slate-800 bg-slate-900/50">
          <ShieldCheck className="w-6 h-6 text-indigo-500 mr-2" />
          <span className="font-bold text-slate-100 tracking-wide uppercase text-sm">FraudOps Pro</span>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
          <div className="pt-2 pb-1">
            <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Operaciones
            </p>
          </div>
          <NavLink to="/" className="flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors text-slate-400 hover:bg-slate-800/50 hover:text-slate-200">
            <ShieldAlert className="w-5 h-5 mr-3" /> Alertas
          </NavLink>
          <NavLink to="/simulador" className="flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors text-slate-400 hover:bg-slate-800/50 hover:text-slate-200">
            <Activity className="w-5 h-5 mr-3" /> Simulador VRM
          </NavLink>
          
          <div className="pt-6 pb-1">
            <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Gestión Administrativa
            </p>
          </div>
          <NavLink to="/admin" className="flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors text-slate-400 hover:bg-slate-800/50 hover:text-slate-200">
            <Users className="w-5 h-5 mr-3" /> Visión Global
          </NavLink>
          <NavLink to="/admin/nuevo" className="flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors text-slate-400 hover:bg-slate-800/50 hover:text-slate-200">
            <UserPlus className="w-5 h-5 mr-3" /> Nuevo Analista
          </NavLink>

          <div className="pt-6 pb-1">
            <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              SecOps & Cumplimiento
            </p>
          </div>
          <NavLink to="/auditoria" className="flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Server className="w-5 h-5 mr-3" /> Auditoría y Salud
          </NavLink>
        </nav>

        <div className="p-4 border-t border-slate-800 text-xs text-slate-600 bg-slate-900/50">
          v2.4.1-enterprise-secops
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-slate-900/50 backdrop-blur-sm border-b border-slate-800 flex items-center justify-between px-8 shadow-sm flex-shrink-0">
          <div className="flex items-center space-x-3">
            <h1 className="text-lg font-semibold text-slate-100 tracking-tight">
              Auditoría Operativa y Salud del Sistema
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              SecOps Nivel 3
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                Sistema Activo
              </span>
            </div>
            <div className="h-6 w-px bg-slate-700"></div>
            <div className="flex items-center space-x-3">
              <div className="flex flex-col text-right">
                <span className="text-sm font-medium text-slate-200">Admin. Seguridad</span>
                <span className="text-xs text-slate-500">ID: SEC-001</span>
              </div>
              <div className="h-9 w-9 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
                <ShieldCheck className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-8 space-y-8">
          
          {/* Top Half: System Health */}
          <section className="space-y-4">
            <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Activity className="w-4 h-4 text-indigo-500" />
              System Health
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Server className="w-16 h-16 text-emerald-500" />
                </div>
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-slate-400">Estado del Procesamiento</span>
                    <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_5px_#10b981]"></span>
                      Activo
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-100 tracking-tight">Worker Background</h3>
                    <p className="text-sm text-slate-500 mt-1">Online & Procesando Cola</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Clock className="w-16 h-16 text-emerald-500" />
                </div>
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-slate-400">Latencia de Datos</span>
                    <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_5px_#10b981]"></span>
                      Sincronizado
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-100 tracking-tight">Última Ingesta</h3>
                    <p className="text-sm text-slate-500 mt-1 flex items-center gap-1.5">
                      <span className="text-emerald-400 font-medium">Hace 1 min</span> 
                      <span className="text-slate-600">•</span> 
                      Pipeline Kafka
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Database className="w-16 h-16 text-emerald-500" />
                </div>
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-slate-400">Carga del Sistema (24h)</span>
                    <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_5px_#10b981]"></span>
                      Óptimo
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-100 tracking-tight">34M Registros</h3>
                    <p className="text-sm text-slate-500 mt-1">Volumen Procesado Exitosamente</p>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* Bottom Half: Audit Trail Table */}
          <section className="space-y-4 pt-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-indigo-500" />
                Bitácora de Auditoría (Audit Trail)
              </h2>
              <button className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1">
                Exportar CSV <ChevronRight className="w-3 h-3" />
              </button>
            </div>
            
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-slate-950 border-b border-slate-800">
                    <tr>
                      <th scope="col" className="px-6 py-4 font-semibold text-slate-400">Marca de Tiempo (Timestamp)</th>
                      <th scope="col" className="px-6 py-4 font-semibold text-slate-400">ID Analista</th>
                      <th scope="col" className="px-6 py-4 font-semibold text-slate-400">ID Anomalía</th>
                      <th scope="col" className="px-6 py-4 font-semibold text-slate-400">Umbrales Modificados</th>
                      <th scope="col" className="px-6 py-4 font-semibold text-slate-400">Decisión Final</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    {AUDIT_LOGS.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-800/30 transition-colors group">
                        <td className="px-6 py-4">
                          <span className="font-mono text-xs text-slate-300 group-hover:text-slate-100 transition-colors">
                            {log.timestamp}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-slate-500" />
                            <span className="font-medium text-slate-200">{log.analystId}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-indigo-400 hover:text-indigo-300 cursor-pointer underline-offset-4 hover:underline transition-all">
                            {log.anomalyId}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-mono text-xs text-slate-400 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                            {log.thresholds}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {log.decision === "Regla Aprobada" ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {log.decision}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                              <XCircle className="w-3.5 h-3.5" />
                              {log.decision}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-4 border-t border-slate-800 bg-slate-900/50 flex items-center justify-between">
                <p className="text-xs text-slate-500">Mostrando 6 registros recientes de 12,459 totales.</p>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-700 bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700 disabled:opacity-50 transition-colors">
                    Anterior
                  </button>
                  <button className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-700 bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700 transition-colors">
                    Siguiente
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
