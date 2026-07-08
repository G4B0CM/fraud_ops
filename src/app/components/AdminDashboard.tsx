import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, Users, ShieldCheck, AlertTriangle, Award, CheckCircle2, ChevronRight } from "lucide-react";

const PERFORMANCE_DATA = [
  { month: "Ene", aprobaciones: 450, fraudeBloqueado: 120 },
  { month: "Feb", aprobaciones: 480, fraudeBloqueado: 135 },
  { month: "Mar", aprobaciones: 510, fraudeBloqueado: 110 },
  { month: "Abr", aprobaciones: 490, fraudeBloqueado: 140 },
  { month: "May", aprobaciones: 530, fraudeBloqueado: 165 },
  { month: "Jun", aprobaciones: 580, fraudeBloqueado: 190 },
];

const ANALYSTS = [
  { id: "ANL-8472", name: "Elena Gómez", rules: 22, prevented: "$1.1M", friction: "0.05%", score: 98, isTop: true, avatar: "EG" },
  { id: "ANL-3921", name: "Ana Torres", rules: 15, prevented: "$850k", friction: "0.08%", score: 92, isTop: false, avatar: "AT" },
  { id: "ANL-5582", name: "Carlos Ruiz", rules: 8, prevented: "$420k", friction: "0.15%", score: 78, isTop: false, avatar: "CR" },
  { id: "ANL-1294", name: "Miguel Santos", rules: 12, prevented: "$610k", friction: "0.11%", score: 85, isTop: false, avatar: "MS" },
];

const TOP_RULES = [
  { id: "RGL-882", creator: "Elena Gómez", condition: "MCC IN [5411, 5541] AND Amount > 1000", impact: "$320k", fp: "0.02%", status: "Activa" },
  { id: "RGL-901", creator: "Ana Torres", condition: "Velocity > 5 AND Country != Origin", impact: "$150k", fp: "0.04%", status: "Activa" },
  { id: "RGL-754", creator: "Elena Gómez", condition: "BIN == 411111 AND Time IN [00:00-04:00]", impact: "$280k", fp: "0.01%", status: "Activa" },
  { id: "RGL-812", creator: "Miguel Santos", condition: "CVV Declines > 3 AND Amount < 5", impact: "$110k", fp: "0.09%", status: "En Observación" },
];

export function AdminDashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Visión Global del Negocio</h1>
          <p className="text-sm text-slate-500 mt-1">Monitoreo de salud del portafolio y desempeño de analistas</p>
        </div>
      </div>

      {/* Global KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="h-10 w-10 rounded-full bg-emerald-50 flex items-center justify-center">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
            </div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-1 rounded-full flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" /> +12%
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Fraude Evitado (YTD)</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">$2.4M</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="h-10 w-10 rounded-full bg-amber-50 flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Tasa de Falsos Positivos</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">0.12%</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="h-10 w-10 rounded-full bg-indigo-50 flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-indigo-600" />
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Reglas Activas en Prod</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">84</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center">
              <Users className="h-5 w-5 text-slate-600" />
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Analistas Activos</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">12</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Analysts Table */}
        <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
            <h2 className="text-base font-semibold text-slate-800">Desempeño de Analistas</h2>
          </div>
          <div className="p-0 overflow-y-auto max-h-[400px]">
            <ul className="divide-y divide-slate-200">
              {ANALYSTS.map((analyst) => (
                <li key={analyst.id} className="p-4 hover:bg-slate-50 transition-colors group cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center text-sm font-bold ${analyst.isTop ? 'bg-indigo-100 text-indigo-700 ring-2 ring-indigo-500 ring-offset-2' : 'bg-slate-100 text-slate-600'}`}>
                        {analyst.avatar}
                      </div>
                      <div>
                        <div className="flex items-center">
                          <p className="text-sm font-semibold text-slate-900">{analyst.name}</p>
                          {analyst.isTop && <Award className="w-4 h-4 ml-1.5 text-amber-500" />}
                        </div>
                        <p className="text-xs text-slate-500">{analyst.id} • {analyst.rules} Reglas</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-emerald-600">{analyst.prevented}</p>
                      <p className="text-xs text-slate-500 flex items-center justify-end mt-0.5">
                        {analyst.friction} FP
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-3 border-t border-slate-200 bg-slate-50 mt-auto">
            <button className="w-full text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center justify-center py-1">
              Ver directorio completo <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>

        {/* Right Column: Chart & Rules Table */}
        <div className="lg:col-span-2 space-y-6 flex flex-col">
          
          {/* Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col">
            <div className="mb-4">
              <h2 className="text-base font-semibold text-slate-800">Evolución de Impacto (Miles de USD)</h2>
              <p className="text-xs text-slate-500">Comparativa mensual de aprobaciones legítimas vs fraude bloqueado</p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={PERFORMANCE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                    formatter={(value: number) => [`$${value}k`, '']}
                  />
                  <Legend iconType="circle" wrapperStyle={{fontSize: '12px', paddingTop: '10px'}} />
                  <Bar name="Aprobaciones Legítimas" dataKey="aprobaciones" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={30} />
                  <Bar name="Fraude Bloqueado" dataKey="fraudeBloqueado" fill="#10b981" radius={[4, 4, 0, 0]} barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Rules Table */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex-1">
            <div className="px-5 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
              <h2 className="text-base font-semibold text-slate-800">Top Reglas por Rendimiento</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500 border-b border-slate-200">
                  <tr>
                    <th scope="col" className="px-5 py-3">ID Regla</th>
                    <th scope="col" className="px-5 py-3">Creador</th>
                    <th scope="col" className="px-5 py-3">Impacto</th>
                    <th scope="col" className="px-5 py-3">Falsos Pos.</th>
                    <th scope="col" className="px-5 py-3">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {TOP_RULES.map((rule) => (
                    <tr key={rule.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-5 py-3 font-medium text-slate-900 whitespace-nowrap">{rule.id}</td>
                      <td className="px-5 py-3 whitespace-nowrap">{rule.creator}</td>
                      <td className="px-5 py-3 font-bold text-emerald-600 whitespace-nowrap">{rule.impact}</td>
                      <td className="px-5 py-3 whitespace-nowrap">{rule.fp}</td>
                      <td className="px-5 py-3 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                          rule.status === 'Activa' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {rule.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
