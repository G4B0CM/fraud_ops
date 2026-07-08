import { Link } from "react-router";
import { AlertCircle, DollarSign, Clock, ChevronRight, Cpu } from "lucide-react";
import { useState } from "react";
import { XAIExplainabilityPanel } from "./XAIExplainabilityPanel";

const ANOMALIES = [
  { id: "ANM-29381", date: "22/06/2026 14:32:01", risk: "Crítico", pattern: "Ataque de BIN", riskColor: "bg-red-100 text-red-700 border-red-200" },
  { id: "ANM-29382", date: "22/06/2026 14:28:15", risk: "Alto", pattern: "Micro-cargos recurrentes", riskColor: "bg-orange-100 text-orange-700 border-orange-200" },
  { id: "ANM-29383", date: "22/06/2026 14:15:44", risk: "Crítico", pattern: "Velocidad inusual (Mismo PAN)", riskColor: "bg-red-100 text-red-700 border-red-200" },
  { id: "ANM-29384", date: "22/06/2026 14:10:09", risk: "Medio", pattern: "Geolocalización inconsistente", riskColor: "bg-amber-100 text-amber-700 border-amber-200" },
  { id: "ANM-29385", date: "22/06/2026 13:55:30", risk: "Alto", pattern: "Ataque de BIN", riskColor: "bg-orange-100 text-orange-700 border-orange-200" },
  { id: "ANM-29386", date: "22/06/2026 13:42:11", risk: "Medio", pattern: "Múltiples declinaciones CVV", riskColor: "bg-amber-100 text-amber-700 border-amber-200" },
];

export function AlertDashboard() {
  const [isXAIPanelOpen, setIsXAIPanelOpen] = useState(false);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Bandeja de Alertas Tempranas</h1>
          <p className="text-sm text-slate-500 mt-1">Monitoreo en tiempo real de transacciones anómalas</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex items-center">
          <div className="h-12 w-12 rounded-full bg-red-50 flex items-center justify-center mr-4">
            <AlertCircle className="h-6 w-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Anomalías Activas</p>
            <p className="text-2xl font-bold text-slate-900 mt-0.5">124</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex items-center">
          <div className="h-12 w-12 rounded-full bg-indigo-50 flex items-center justify-center mr-4">
            <DollarSign className="h-6 w-6 text-indigo-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Fraude Potencial (USD)</p>
            <p className="text-2xl font-bold text-slate-900 mt-0.5">$342,500</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex items-center">
          <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center mr-4">
            <Clock className="h-6 w-6 text-slate-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Última Ingesta</p>
            <p className="text-lg font-bold text-slate-900 mt-0.5">Hace 5 min</p>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-base font-semibold text-slate-800">Incidentes Recientes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500 border-b border-slate-200">
              <tr>
                <th scope="col" className="px-6 py-3">ID Anomalía</th>
                <th scope="col" className="px-6 py-3">Fecha/Hora</th>
                <th scope="col" className="px-6 py-3">Riesgo Proyectado</th>
                <th scope="col" className="px-6 py-3">Patrón Detectado</th>
                <th scope="col" className="px-6 py-3 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ANOMALIES.map((anomaly) => (
                <tr key={anomaly.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900 whitespace-nowrap">{anomaly.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{anomaly.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${anomaly.riskColor}`}>
                      {anomaly.risk}
                    </span>
                  </td>
                  <td className="px-6 py-4">{anomaly.pattern}</td>
                  <td className="px-6 py-4 text-right whitespace-nowrap space-x-2">
                    <button
                      onClick={() => setIsXAIPanelOpen(true)}
                      className="inline-flex items-center justify-center px-3 py-1.5 border border-indigo-200 shadow-sm text-xs font-medium rounded-md text-indigo-700 bg-indigo-50 hover:bg-indigo-100 hover:border-indigo-300 focus:outline-none transition-colors"
                    >
                      <Cpu className="mr-1.5 h-3.5 w-3.5" />
                      XAI
                    </button>
                    <Link
                      to="/simulador"
                      className="inline-flex items-center justify-center px-3 py-1.5 border border-slate-300 shadow-sm text-xs font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 hover:text-indigo-600 focus:outline-none transition-colors"
                    >
                      Simular
                      <ChevronRight className="ml-1.5 h-3.5 w-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <XAIExplainabilityPanel 
        open={isXAIPanelOpen} 
        onOpenChange={setIsXAIPanelOpen} 
      />
    </div>
  );
}
