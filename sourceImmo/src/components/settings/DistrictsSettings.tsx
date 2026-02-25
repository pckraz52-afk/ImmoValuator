import React, { useState } from 'react';
import { useSettings } from '../../contexts/SettingsContext';
import { Trash2, Plus, Pencil } from 'lucide-react';
import { ConfirmationModal } from '../ui/ConfirmationModal';
import { EditDistrictModal } from './EditDistrictModal';

export function DistrictsSettings() {
  const { districts, basePrices, addDistrict, updateDistrict, deleteDistrict } = useSettings();
  const [newDistrictName, setNewDistrictName] = useState('');
  const [newLandPrice, setNewLandPrice] = useState(0);
  const [newBuiltPrice, setNewBuiltPrice] = useState(0);
  
  const [districtToDelete, setDistrictToDelete] = useState<string | null>(null);
  const [districtToEdit, setDistrictToEdit] = useState<string | null>(null);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newDistrictName && newLandPrice >= 0 && newBuiltPrice >= 0) {
      await addDistrict(newDistrictName, newLandPrice, newBuiltPrice);
      setNewDistrictName('');
      setNewLandPrice(0);
      setNewBuiltPrice(0);
    }
  };

  const handleUpdate = async (landPrice: number, builtPrice: number) => {
    if (districtToEdit) {
      await updateDistrict(districtToEdit, landPrice, builtPrice);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-900">Districts</h2>
      <p className="text-sm text-slate-500">Gérez la liste des districts couverts par l'application.</p>
      
      {/* Add District Form */}
      <form onSubmit={handleAdd} className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-4">
        <h3 className="text-sm font-medium text-slate-900">Ajouter un district</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Nom du district"
            value={newDistrictName}
            onChange={(e) => setNewDistrictName(e.target.value)}
            className="text-sm border-slate-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
            required
          />
          <input
            type="number"
            placeholder="Prix terrain (Ar/m²)"
            value={newLandPrice || ''}
            onChange={(e) => setNewLandPrice(Number(e.target.value))}
            className="text-sm border-slate-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
            required
          />
          <input
            type="number"
            placeholder="Prix bâti (Ar/m²)"
            value={newBuiltPrice || ''}
            onChange={(e) => setNewBuiltPrice(Number(e.target.value))}
            className="text-sm border-slate-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
            required
          />
        </div>
        <button
          type="submit"
          className="flex items-center px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" /> Ajouter
        </button>
      </form>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">District</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Prix Terrain (Ar/m²)</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Prix Bâti (Ar/m²)</th>
              <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {districts.map((district) => {
              const prices = basePrices[district] || { land: 0, built: 0 };
              return (
                <tr key={district} className="hover:bg-slate-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{district}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{prices.land.toLocaleString()} Ar</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{prices.built.toLocaleString()} Ar</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <button 
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDistrictToEdit(district);
                        }}
                        className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors" 
                        title="Modifier"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDistrictToDelete(district);
                        }}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ConfirmationModal
        isOpen={!!districtToDelete}
        onClose={() => setDistrictToDelete(null)}
        onConfirm={() => {
          if (districtToDelete) {
            deleteDistrict(districtToDelete);
          }
        }}
        title="Supprimer le district"
        message={`Êtes-vous sûr de vouloir supprimer le district "${districtToDelete}" ? Cette action est irréversible.`}
        confirmLabel="Supprimer"
        isDestructive
      />

      {districtToEdit && (
        <EditDistrictModal
          isOpen={!!districtToEdit}
          onClose={() => setDistrictToEdit(null)}
          onSave={handleUpdate}
          districtName={districtToEdit}
          initialLandPrice={basePrices[districtToEdit]?.land || 0}
          initialBuiltPrice={basePrices[districtToEdit]?.built || 0}
        />
      )}
    </div>
  );
}
