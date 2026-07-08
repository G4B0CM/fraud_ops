import { UserPlus, Shield, Mail, Briefcase, Key, CheckCircle2, AlertCircle, Save, X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";

export function CreateAnalyst() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      navigate("/admin");
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Registro de Nuevo Analista</h1>
          <p className="text-sm text-slate-500 mt-1">Aprovisionamiento de credenciales y configuración de permisos VRM</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => navigate("/admin")}
            className="inline-flex items-center px-4 py-2 border border-slate-300 shadow-sm text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            <X className="w-4 h-4 mr-2" />
            Cancelar
          </button>
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors disabled:opacity-70"
          >
            {isSubmitting ? (
              <span className="inline-flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Procesando...
              </span>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Crear Perfil y Enviar Accesos
              </>
            )}
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          
          {/* Section 1: Información Personal */}
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-4 flex items-center">
              <UserPlus className="w-4 h-4 mr-2 text-indigo-600" />
              Identidad Corporativa
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nombres</label>
                <input 
                  type="text" 
                  required
                  placeholder="ej. Laura"
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-50 focus:bg-white transition-colors text-slate-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Apellidos</label>
                <input 
                  type="text" 
                  required
                  placeholder="ej. Martínez"
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-50 focus:bg-white transition-colors text-slate-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Correo Electrónico Corporativo</label>
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-slate-400" />
                  </div>
                  <input 
                    type="email" 
                    required
                    placeholder="l.martinez@empresa.com"
                    className="w-full pl-9 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-50 focus:bg-white transition-colors text-slate-900"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">ID de Analista (Autogenerado)</label>
                <input 
                  type="text" 
                  disabled
                  value="ANL-8943"
                  className="w-full px-3 py-2 border border-slate-200 rounded-md bg-slate-100 sm:text-sm text-slate-500 font-mono cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Rol y Equipo */}
          <div className="p-6 border-b border-slate-200 bg-slate-50/50">
            <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-4 flex items-center">
              <Briefcase className="w-4 h-4 mr-2 text-indigo-600" />
              Asignación de Equipo
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nivel de Seniority</label>
                <select className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white text-slate-900 shadow-sm">
                  <option value="jr">Analista Junior (L1)</option>
                  <option value="ssr">Analista Semi-Senior (L2)</option>
                  <option value="sr">Analista Senior (L3)</option>
                  <option value="lead">Lead de Fraude (L4)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Región / Unidad de Negocio</label>
                <select className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white text-slate-900 shadow-sm">
                  <option value="latam">LATAM - Retail</option>
                  <option value="latam_corp">LATAM - Corporate</option>
                  <option value="na">Norteamérica</option>
                  <option value="emea">EMEA</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Permisos de Seguridad y Límites */}
          <div className="p-6">
            <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-4 flex items-center">
              <Shield className="w-4 h-4 mr-2 text-indigo-600" />
              Privilegios y Límites Operativos
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Privilegios Toggles */}
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input id="perm-backtest" type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500" />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="perm-backtest" className="font-medium text-slate-700">Acceso a Simulador VRM</label>
                    <p className="text-slate-500">Permite realizar backtesting con datos históricos ofuscados.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input id="perm-deploy" type="checkbox" className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500" />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="perm-deploy" className="font-medium text-slate-700">Despliegue a Producción</label>
                    <p className="text-slate-500">Capacidad de activar reglas sin revisión de un Lead (Maker/Checker bypass).</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input id="perm-pii" type="checkbox" className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500" />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="perm-pii" className="font-medium text-slate-700">Desofuscación PII</label>
                    <p className="text-slate-500">Visualización de datos sensibles de tarjetahabientes (Requiere token 2FA adicional).</p>
                  </div>
                </div>
              </div>

              {/* Límites Cuantitativos */}
              <div className="space-y-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Límite de Fricción Permitida (%)</label>
                  <div className="flex items-center space-x-2">
                    <input 
                      type="number" 
                      defaultValue={0.15}
                      step={0.01}
                      className="w-24 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white text-slate-900"
                    />
                    <span className="text-sm text-slate-500">% Max. Falsos Positivos</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Ventana de Datos (Backtesting)</label>
                  <select className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white text-slate-900">
                    <option>Últimos 30 días</option>
                    <option>Últimos 90 días</option>
                    <option>Últimos 6 meses</option>
                    <option>Histórico Completo (Alto Cómputo)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Audit Trail Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-blue-800">
            <h4 className="font-semibold mb-1">Registro de Auditoría SOC2</h4>
            <p>La creación de este perfil será registrada bajo su firma de administrador. El nuevo analista recibirá un enlace de primer acceso que expira en 24 horas y requiere configuración de autenticación multifactor (MFA).</p>
          </div>
        </div>
      </form>
    </div>
  );
}
