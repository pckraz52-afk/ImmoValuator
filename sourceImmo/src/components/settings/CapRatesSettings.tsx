import React from 'react';
import { useSettings } from '../../contexts/SettingsContext';

export function CapRatesSettings() {
  const { capRates, updateCapRate } = useSettings();

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-900">Taux d'Actualisation</h2>
      <p className="text-sm text-slate-500">Définissez les taux de capitalisation pour l'estimation par revenu locatif.</p>
      
      <div className="grid grid-cols-1 gap-4 max-w-lg">
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="font-medium text-slate-900 mb-3">Centre Ville (Renivohitra)</h3>
          <div className="flex items-center space-x-2">
            <input
              type="number"
              step="0.005"
              value={capRates.center}
              onChange={(e) => updateCapRate('center', Number(e.target.value))}
              className="w-full text-sm border-slate-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
            />
            <span className="text-slate-500 text-sm">= {(capRates.center * 100).toFixed(1)}%</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="font-medium text-slate-900 mb-3">Périphérie (Avaradrano, Atsimondrano...)</h3>
          <div className="flex items-center space-x-2">
            <input
              type="number"
              step="0.005"
              value={capRates.periphery}
              onChange={(e) => updateCapRate('periphery', Number(e.target.value))}
              className="w-full text-sm border-slate-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
            />
            <span className="text-slate-500 text-sm">= {(capRates.periphery * 100).toFixed(1)}%</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="font-medium text-slate-900 mb-3">Zones Éloignées</h3>
          <div className="flex items-center space-x-2">
            <input
              type="number"
              step="0.005"
              value={capRates.remote}
              onChange={(e) => updateCapRate('remote', Number(e.target.value))}
              className="w-full text-sm border-slate-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
            />
            <span className="text-slate-500 text-sm">= {(capRates.remote * 100).toFixed(1)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
