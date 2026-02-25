import React from 'react';
import { useSettings } from '../../contexts/SettingsContext';
import { formatCurrency } from '../../lib/utils';

export function BasePricesSettings() {
  const { basePrices, updateBasePrice, districts } = useSettings();

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-900">Prix de Référence (m²)</h2>
      <p className="text-sm text-slate-500">Définissez les prix de base au m² pour le terrain et le bâti par district.</p>
      
      <div className="grid grid-cols-1 gap-4">
        {districts.map(district => (
          <div key={district} className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
            <h3 className="font-medium text-slate-900 mb-3">{district}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Terrain (Ar/m²)</label>
                <input
                  type="number"
                  value={basePrices[district].land}
                  onChange={(e) => updateBasePrice(district, 'land', Number(e.target.value))}
                  className="w-full text-sm border-slate-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Bâti (Ar/m²)</label>
                <input
                  type="number"
                  value={basePrices[district].built}
                  onChange={(e) => updateBasePrice(district, 'built', Number(e.target.value))}
                  className="w-full text-sm border-slate-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
