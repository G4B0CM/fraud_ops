import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import * as Slider from "@radix-ui/react-slider";
import { Copy, Terminal, CheckCircle2 } from "lucide-react";

const CHART_DATA = [
  { threshold: "0", fraudeEvitado: 10000, falsosPositivos: 100 },
  { threshold: "20", fraudeEvitado: 18000, falsosPositivos: 300 },
  { threshold: "40", fraudeEvitado: 29000, falsosPositivos: 600 },
  { threshold: "60", fraudeEvitado: 45200, falsosPositivos: 1200 },
  { threshold: "80", fraudeEvitado: 48000, falsosPositivos: 3500 },
  { threshold: "100", fraudeEvitado: 51000, falsosPositivos: 8000 },
];

export function ImpactSimulator() {
  const [mcc, setMcc] = useState("5411, 5541");
  const [velocity, setVelocity] = useState([3]);
  const [amountRange, setAmountRange] = useState([500, 10000]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`IF (Amount > ${amountRange[0]} AND MCC IN [${mcc}] AND Velocity > ${velocity[0]}) THEN DECLINE`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Simulador de Impacto Financiero</h1>
        <p className="text-sm text-slate-500 mt-1">Sandbox de backtesting para reglas de Risk Manager</p>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        {/* Left Panel: Parametrización */}
        <div className="w-full lg:w-80 flex-shrink-0 bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
          <h2 className="text-base font-semibold text-slate-800 mb-6">Ajuste de Umbrales</h2>
          
          <div className="space-y-8 flex-1">
            {/* Amount Range Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="block text-sm font-medium text-slate-700">Rango de Monto (USD)</label>
                <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                  ${amountRange[0]} - ${amountRange[1]}
                </span>
              </div>
              <Slider.Root
                className="relative flex items-center select-none touch-none w-full h-5"
                value={amountRange}
                max={10000}
                step={100}
                minStepsBetweenThumbs={1}
                onValueChange={setAmountRange}
              >
                <Slider.Track className="bg-slate-200 relative grow rounded-full h-[4px]">
                  <Slider.Range className="absolute bg-indigo-600 rounded-full h-full" />
                </Slider.Track>
                <Slider.Thumb
                  className="block w-5 h-5 bg-white border-2 border-indigo-600 shadow-sm rounded-[10px] hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all cursor-grab active:cursor-grabbing"
                  aria-label="Min Amount"
                />
                <Slider.Thumb
                  className="block w-5 h-5 bg-white border-2 border-indigo-600 shadow-sm rounded-[10px] hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all cursor-grab active:cursor-grabbing"
                  aria-label="Max Amount"
                />
              </Slider.Root>
            </div>

            {/* MCC Dropdown */}
            <div className="space-y-2">
              <label htmlFor="mcc" className="block text-sm font-medium text-slate-700">Código de Comercio (MCC)</label>
              <select
                id="mcc"
                value={mcc}
                onChange={(e) => setMcc(e.target.value)}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 border focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white text-slate-700 shadow-sm"
              >
                <option value="5411, 5541">5411 (Groceries), 5541 (Gas)</option>
                <option value="5732">5732 (Electronics)</option>
                <option value="4829">4829 (Money Transfer)</option>
                <option value="5999">5999 (Misc Retail)</option>
              </select>
            </div>

            {/* Velocity Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="block text-sm font-medium text-slate-700">Velocidad (Tx/Hora)</label>
                <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                  &gt; {velocity[0]} tx
                </span>
              </div>
              <Slider.Root
                className="relative flex items-center select-none touch-none w-full h-5"
                value={velocity}
                max={20}
                step={1}
                onValueChange={setVelocity}
              >
                <Slider.Track className="bg-slate-200 relative grow rounded-full h-[4px]">
                  <Slider.Range className="absolute bg-indigo-600 rounded-full h-full" />
                </Slider.Track>
                <Slider.Thumb
                  className="block w-5 h-5 bg-white border-2 border-indigo-600 shadow-sm rounded-[10px] hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all cursor-grab active:cursor-grabbing"
                  aria-label="Velocity"
                />
              </Slider.Root>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 mt-auto">
            <button
              type="button"
              className="w-full inline-flex justify-center items-center px-4 py-2.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              Ejecutar Backtesting
            </button>
          </div>
        </div>

        {/* Right Area: Visualizations */}
        <div className="flex-1 flex flex-col space-y-6 min-w-0">
          
          {/* Top: Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-center">
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider text-center">Fraude Evitado</p>
              <p className="text-3xl font-bold text-emerald-600 mt-2 text-center">$45,200</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-center">
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider text-center">Falsos Positivos</p>
              <p className="text-3xl font-bold text-red-600 mt-2 text-center">$1,200</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-center">
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider text-center">Tasa de Fricción</p>
              <p className="text-3xl font-bold text-slate-700 mt-2 text-center">0.08%</p>
            </div>
          </div>

          {/* Middle: Chart */}
          <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 p-6 min-h-[300px] flex flex-col">
            <h3 className="text-sm font-semibold text-slate-800 mb-4">Trade-off Curve: Fraude vs Falsos Positivos</h3>
            <div className="flex-1 w-full h-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={CHART_DATA}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorFraude" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorFalsos" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="threshold" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickMargin={10} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
                  />
                  <Legend verticalAlign="top" height={36} iconType="circle" />
                  <Area type="monotone" name="Fraude Evitado" dataKey="fraudeEvitado" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorFraude)" />
                  <Area type="monotone" name="Falsos Positivos" dataKey="falsosPositivos" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorFalsos)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bottom: Export */}
          <div className="bg-[#0f172a] rounded-xl shadow-lg border border-slate-700 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-slate-400" />
                <h3 className="text-xs font-medium text-slate-300 uppercase tracking-wider">Sintaxis Recomendada (Visa Risk Manager)</h3>
              </div>
              <button
                onClick={handleCopy}
                className="inline-flex items-center px-2.5 py-1.5 border border-slate-700 rounded text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-slate-500"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 mr-1.5" />
                    Copiar Regla
                  </>
                )}
              </button>
            </div>
            <div className="p-4 bg-[#0f172a] overflow-x-auto">
              <code className="text-sm font-mono text-emerald-400">
                <span className="text-pink-400">IF</span> (Amount &gt; {amountRange[0]} <span className="text-pink-400">AND</span> MCC <span className="text-pink-400">IN</span> [{mcc}] <span className="text-pink-400">AND</span> Velocity &gt; {velocity[0]}) <span className="text-pink-400">THEN DECLINE</span>
              </code>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
