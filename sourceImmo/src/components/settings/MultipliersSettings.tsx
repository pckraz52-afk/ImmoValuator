import React from 'react';
import { useSettings } from '../../contexts/SettingsContext';

export function MultipliersSettings() {
  const { arrondissementMultipliers, updateArrondissementMultiplier, arrondissements } = useSettings();

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-900">Multiplicateurs Arrondissements</h2>
      <p className="text-sm text-slate-500">Ajustez les coefficients de valeur pour chaque arrondissement d'Antananarivo Renivohitra. (1.0 = Prix de base)</p>
      
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Arrondissement</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Multiplicateur</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {arrondissements.map(arr => (
              <tr key={arr}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{arr}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                  <input
                    type="number"
                    step="0.1"
                    value={arrondissementMultipliers[arr] || 1}
                    onChange={(e) => updateArrondissementMultiplier(arr, Number(e.target.value))}
                    className="w-24 text-sm border-slate-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
