import React, { useState } from 'react';
import { useSettings } from '../../contexts/SettingsContext';
import { Trash2, Plus, Pencil } from 'lucide-react';
import { ConfirmationModal } from '../ui/ConfirmationModal';
import { EditArrondissementModal } from './EditArrondissementModal';

export function ArrondissementsSettings() {
  const { arrondissements, arrondissementMultipliers, addArrondissement, updateArrondissement, deleteArrondissement } = useSettings();
  const [newName, setNewName] = useState('');
  const [newMultiplier, setNewMultiplier] = useState(1.0);
  
  const [arrondissementToDelete, setArrondissementToDelete] = useState<string | null>(null);
  const [arrondissementToEdit, setArrondissementToEdit] = useState<string | null>(null);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newName && newMultiplier > 0) {
      await addArrondissement(newName, newMultiplier);
      setNewName('');
      setNewMultiplier(1.0);
    }
  };

  const handleUpdate = async (oldName: string, newName: string, multiplier: number) => {
    await updateArrondissement(oldName, newName, multiplier);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-900">Arrondissements</h2>
      <p className="text-sm text-slate-500">Gérez la liste des arrondissements d'Antananarivo Renivohitra.</p>
      
      {/* Add Arrondissement Form */}
      <form onSubmit={handleAdd} className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-4">
        <h3 className="text-sm font-medium text-slate-900">Ajouter un arrondissement</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Nom (ex: 7ème Arrondissement)"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="text-sm border-slate-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
            required
          />
          <input
            type="number"
            step="0.1"
            placeholder="Multiplicateur (ex: 1.0)"
            value={newMultiplier}
            onChange={(e) => setNewMultiplier(Number(e.target.value))}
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
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Arrondissement</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Multiplicateur</th>
              <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {arrondissements.map((arr) => (
              <tr key={arr} className="hover:bg-slate-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{arr}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{arrondissementMultipliers[arr] || 1.0}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end space-x-2">
                    <button 
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setArrondissementToEdit(arr);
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
                        setArrondissementToDelete(arr);
                      }}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-colors"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmationModal
        isOpen={!!arrondissementToDelete}
        onClose={() => setArrondissementToDelete(null)}
        onConfirm={() => {
          if (arrondissementToDelete) {
            deleteArrondissement(arrondissementToDelete);
          }
        }}
        title="Supprimer l'arrondissement"
        message={`Êtes-vous sûr de vouloir supprimer "${arrondissementToDelete}" ? Cette action est irréversible.`}
        confirmLabel="Supprimer"
        isDestructive
      />

      {arrondissementToEdit && (
        <EditArrondissementModal
          isOpen={!!arrondissementToEdit}
          onClose={() => setArrondissementToEdit(null)}
          onSave={handleUpdate}
          arrondissementName={arrondissementToEdit}
          initialMultiplier={arrondissementMultipliers[arrondissementToEdit] || 1.0}
        />
      )}
    </div>
  );
}
