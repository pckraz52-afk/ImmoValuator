import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface EditDistrictModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (landPrice: number, builtPrice: number) => Promise<void>;
  districtName: string;
  initialLandPrice: number;
  initialBuiltPrice: number;
}

export function EditDistrictModal({
  isOpen,
  onClose,
  onSave,
  districtName,
  initialLandPrice,
  initialBuiltPrice,
}: EditDistrictModalProps) {
  const [landPrice, setLandPrice] = useState(initialLandPrice);
  const [builtPrice, setBuiltPrice] = useState(initialBuiltPrice);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLandPrice(initialLandPrice);
      setBuiltPrice(initialBuiltPrice);
    }
  }, [isOpen, initialLandPrice, initialBuiltPrice]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSave(landPrice, builtPrice);
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex items-start justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">Modifier {districtName}</h3>
            <button 
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Prix Terrain (Ar/m²)
              </label>
              <input
                type="number"
                value={landPrice}
                onChange={(e) => setLandPrice(Number(e.target.value))}
                className="w-full text-sm border-slate-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                required
                min="0"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Prix Bâti (Ar/m²)
              </label>
              <input
                type="number"
                value={builtPrice}
                onChange={(e) => setBuiltPrice(Number(e.target.value))}
                className="w-full text-sm border-slate-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                required
                min="0"
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-colors"
                disabled={isSubmitting}
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors disabled:opacity-50"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
