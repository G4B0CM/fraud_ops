import React, { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X, Info, ShieldAlert, Cpu } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, 
  ScatterChart, Scatter, ZAxis, CartesianGrid, Legend
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Mock Data for Feature Importance
const featureImportanceData = [
  { name: 'Monto (USD)', value: 45, color: '#6366f1' }, // Indigo 500
  { name: 'Velocidad (tx/hr)', value: 35, color: '#818cf8' }, // Indigo 400
  { name: 'MCC (Categoría)', value: 20, color: '#a5b4fc' }, // Indigo 300
];

// Mock Data for Scatter Plot
const generateScatterData = (count: number, isAnomaly: boolean) => {
  return Array.from({ length: count }).map((_, i) => ({
    x: Math.random() * 1000 + (isAnomaly ? 300 : 0), // Monto
    y: Math.random() * 10 + (isAnomaly ? 4 : 0),    // Velocidad
    z: Math.random() * 100, // Size
  }));
};

const normalBehaviorData = generateScatterData(150, false);
const anomalyData = generateScatterData(25, true);

interface XAIExplainabilityPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function XAIExplainabilityPanel({ open, onOpenChange }: XAIExplainabilityPanelProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 w-full max-w-lg md:max-w-xl bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-500/20 rounded-md border border-indigo-500/30">
                <Cpu className="w-5 h-5 text-indigo-400" />
              </div>
              <Dialog.Title className="text-lg font-semibold text-slate-100 tracking-tight">
                Análisis Heurístico de Anomalía
              </Dialog.Title>
            </div>
            <Dialog.Close asChild>
              <button className="p-2 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-100 transition-colors">
                <X className="w-5 h-5" />
                <span className="sr-only">Cerrar</span>
              </button>
            </Dialog.Close>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
            
            {/* Section 1: IF/THEN Rule Block */}
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
                <ShieldAlert className="w-4 h-4 text-slate-400" />
                Regla Desencadenada (Lógica de Decisión)
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 font-mono text-sm shadow-inner">
                <div className="flex flex-col space-y-2">
                  <div className="flex gap-2">
                    <span className="text-indigo-400 font-bold">SI</span>
                    <span className="text-slate-200">Monto &gt; $500</span>
                  </div>
                  <div className="flex gap-2 pl-4">
                    <span className="text-indigo-400 font-bold">Y</span>
                    <span className="text-slate-200">Velocidad &gt; 3 tx/hr</span>
                  </div>
                  <div className="flex gap-2 pt-2 mt-2 border-t border-slate-800/50">
                    <span className="text-red-400 font-bold">ENTONCES</span>
                    <span className="text-slate-200">Clasificar como Anomalía Crítica</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Feature Importance */}
            <section className="space-y-4">
              <div className="flex items-center justify-between text-sm font-medium text-slate-300">
                <span className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-slate-400" />
                  Importancia de Variables (Feature Importance)
                </span>
                <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">SHAP Values</span>
              </div>
              <div className="bg-slate-800/50 border border-slate-800 rounded-lg p-4 h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={featureImportanceData}
                    layout="vertical"
                    margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
                  >
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#94a3b8', fontSize: 12 }} 
                      width={120}
                    />
                    <Tooltip 
                      cursor={{ fill: '#334155', opacity: 0.4 }}
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                      itemStyle={{ color: '#818cf8' }}
                      formatter={(value) => [`${value}%`, 'Contribución']}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                      {featureImportanceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            {/* Section 3: Scatter Plot (Clustering) */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
                Distribución del Cluster: Comportamiento vs Anomalía
              </div>
              <div className="bg-slate-800/50 border border-slate-800 rounded-lg p-4 h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 10, right: 10, bottom: 20, left: -10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis 
                      type="number" 
                      dataKey="x" 
                      name="Monto" 
                      unit=" USD" 
                      stroke="#64748b" 
                      tick={{ fill: '#64748b', fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis 
                      type="number" 
                      dataKey="y" 
                      name="Velocidad" 
                      unit=" tx/h" 
                      stroke="#64748b" 
                      tick={{ fill: '#64748b', fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <ZAxis type="number" dataKey="z" range={[20, 60]} name="Score" />
                    <Tooltip 
                      cursor={{ strokeDasharray: '3 3' }} 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc', fontSize: '12px' }}
                    />
                    <Legend 
                      verticalAlign="top" 
                      height={36} 
                      iconType="circle"
                      wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }}
                    />
                    <Scatter name="Comportamiento Normal" data={normalBehaviorData} fill="#64748b" opacity={0.6} />
                    <Scatter name="Anomalía Detectada" data={anomalyData} fill="#ef4444" opacity={0.8} />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </section>
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-slate-800 bg-slate-900/95 flex justify-end gap-3">
            <Dialog.Close asChild>
              <button className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors">
                Cancelar
              </button>
            </Dialog.Close>
            <button 
              className="px-5 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 border border-indigo-500 rounded-lg shadow-sm transition-colors flex items-center gap-2"
              onClick={() => onOpenChange(false)}
            >
              Validar y Continuar a Backtesting
            </button>
          </div>
          
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
