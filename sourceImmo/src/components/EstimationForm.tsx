import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { PropertyData, EstimationResult } from '../types';
import { calculateEstimation } from '../utils/estimation';
import { cn, formatCurrency } from '../lib/utils';
import { useSettings } from '../contexts/SettingsContext';
import { 
  MapPin, 
  Ruler, 
  Banknote, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2,
  Building2,
  Trees,
  ShieldAlert
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

// --- Components ---

const StepIndicator = ({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) => {
  return (
    <div className="flex items-center justify-center mb-8 space-x-2">
      {Array.from({ length: totalSteps }).map((_, idx) => (
        <div
          key={idx}
          className={cn(
            "h-2 rounded-full transition-all duration-300",
            idx + 1 === currentStep ? "w-8 bg-emerald-600" : 
            idx + 1 < currentStep ? "w-8 bg-emerald-200" : "w-2 bg-slate-200"
          )}
        />
      ))}
    </div>
  );
};

const FormSection = ({ title, icon: Icon, children }: { title: string; icon: any; children: React.ReactNode }) => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="flex items-center space-x-3 border-b border-slate-200 pb-4">
      <div className="p-2 bg-slate-100 rounded-lg text-slate-700">
        <Icon className="w-6 h-6" />
      </div>
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {children}
    </div>
  </div>
);

const InputGroup = ({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) => (
  <div className={cn("space-y-2", className)}>
    <label className="block text-sm font-medium text-slate-700">{label}</label>
    {children}
  </div>
);

const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>((props, ref) => (
  <div className="relative">
    <select
      ref={ref}
      className="w-full appearance-none bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block p-2.5 pr-8"
      {...props}
    />
    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-700">
      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
    </div>
  </div>
));

const Checkbox = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement> & { label: string }>(({ label, ...props }, ref) => (
  <label className="flex items-center space-x-3 p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
    <input
      type="checkbox"
      ref={ref}
      className="w-4 h-4 text-emerald-600 bg-gray-100 border-gray-300 rounded focus:ring-emerald-500"
      {...props}
    />
    <span className="text-sm font-medium text-slate-700">{label}</span>
  </label>
));

const RadioCard = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement> & { label: string; description?: string }>(({ label, description, ...props }, ref) => (
   <label className="relative flex flex-col p-4 border border-slate-200 rounded-xl cursor-pointer hover:border-emerald-500 hover:bg-emerald-50/30 transition-all has-[:checked]:border-emerald-600 has-[:checked]:bg-emerald-50 has-[:checked]:ring-1 has-[:checked]:ring-emerald-600">
    <div className="flex items-center justify-between">
      <span className="font-medium text-slate-900">{label}</span>
      <input type="radio" ref={ref} className="text-emerald-600 focus:ring-emerald-500" {...props} />
    </div>
    {description && <span className="text-xs text-slate-500 mt-1">{description}</span>}
  </label>
));


export default function EstimationForm() {
  const { basePrices, arrondissementMultipliers, capRates, districts, arrondissements } = useSettings();
  
  const methods = useForm<PropertyData>({
    defaultValues: {
      district: 'Antananarivo Renivohitra',
      landTenure: 'Titre foncier',
      constructionType: 'Brique',
      propertyState: 'Bon',
      zoneType: 'Mi-haut',
      accessibility: 'Route pavée',
      securityLevel: 'Moyen',
      topography: 'Plat',
      waterSource: 'JIRAMA',
      electricitySource: 'JIRAMA',
      sanitation: 'Fosse septique',
      kitchen: 'Simple',
      demandLevel: 'Moyen',
      urgency: 'Moyenne',
      risks: { flood: false, landslide: false, erosion: false },
      proximity: { taxiBe: false, market: false, school: false, healthCenter: false },
      securityFeatures: { wall: false, barbedWire: false, gate: false, guard: false },
    }
  });
  const [step, setStep] = useState(1);
  const [result, setResult] = useState<EstimationResult | null>(null);

  const onSubmit = (data: PropertyData) => {
    const estimation = calculateEstimation(data, basePrices, arrondissementMultipliers, capRates);
    setResult(estimation);
    setStep(6); // Go to results
  };

  const nextStep = async () => {
    const isValid = await methods.trigger();
    if (isValid) setStep(s => s + 1);
  };

  const prevStep = () => setStep(s => s - 1);

  const selectedDistrict = methods.watch('district');

  return (
    <div className="max-w-4xl mx-auto">
        {step < 6 && (
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Estimation Immobilière Expert</h1>
            <p className="text-slate-500">Analyse précise adaptée au marché d'Analamanga</p>
          </div>
        )}

        {step < 6 && <StepIndicator currentStep={step} totalSteps={5} />}

        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 sm:p-8">
              
              {/* STEP 1: LOCALISATION */}
              {step === 1 && (
                <FormSection title="Localisation & Environnement" icon={MapPin}>
                  <InputGroup label="District" className="col-span-full md:col-span-1">
                    <Select {...methods.register('district')}>
                      {districts.map(d => <option key={d} value={d}>{d}</option>)}
                    </Select>
                  </InputGroup>

                  {selectedDistrict === 'Antananarivo Renivohitra' && (
                    <InputGroup label="Arrondissement">
                      <Select {...methods.register('arrondissement')}>
                        <option value="">Sélectionner...</option>
                        {arrondissements.map(a => <option key={a} value={a}>{a}</option>)}
                      </Select>
                    </InputGroup>
                  )}

                  <InputGroup label="Commune / Quartier">
                    <input type="text" {...methods.register('commune')} className="w-full border-slate-300 rounded-lg p-2.5" placeholder="Ex: Ivandry, Ambohimanarina..." />
                  </InputGroup>

                  <InputGroup label="Fokontany">
                    <input type="text" {...methods.register('fokontany')} className="w-full border-slate-300 rounded-lg p-2.5" placeholder="Nom du Fokontany" />
                  </InputGroup>

                  <InputGroup label="Type de zone" className="col-span-full">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <RadioCard label="Haut quartier" description="Colline, vue dégagée" value="Haut quartier" {...methods.register('zoneType')} />
                      <RadioCard label="Mi-haut" description="Zone intermédiaire" value="Mi-haut" {...methods.register('zoneType')} />
                      <RadioCard label="Bas-fond" description="Plaine, rizière" value="Bas-fond" {...methods.register('zoneType')} />
                    </div>
                  </InputGroup>

                  <InputGroup label="Accessibilité" className="col-span-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <RadioCard label="Route pavée / Goudron" value="Route pavée" {...methods.register('accessibility')} />
                      <RadioCard label="Route secondaire" value="Route secondaire" {...methods.register('accessibility')} />
                      <RadioCard label="Piste carrossable" value="Piste carrossable" {...methods.register('accessibility')} />
                      <RadioCard label="Piste difficile" value="Piste difficile / impraticable" {...methods.register('accessibility')} />
                    </div>
                  </InputGroup>

                  <div className="col-span-full space-y-3">
                    <label className="block text-sm font-medium text-slate-700">Risques spécifiques (Critique)</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <Checkbox label="Risque d'inondation" {...methods.register('risks.flood')} />
                      <Checkbox label="Glissement de terrain" {...methods.register('risks.landslide')} />
                      <Checkbox label="Érosion" {...methods.register('risks.erosion')} />
                    </div>
                  </div>
                </FormSection>
              )}

              {/* STEP 2: TERRAIN */}
              {step === 2 && (
                <FormSection title="Terrain & Statut Foncier" icon={Ruler}>
                  <InputGroup label="Statut Foncier (Juridique)" className="col-span-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <RadioCard label="Titre Foncier" description="Sécurité maximale" value="Titre foncier" {...methods.register('landTenure')} />
                      <RadioCard label="Certificat Foncier" description="Sécurité moyenne" value="Certificat foncier" {...methods.register('landTenure')} />
                      <RadioCard label="Lettre de propriété" description="Reconnaissance locale" value="Lettre de propriété" {...methods.register('landTenure')} />
                      <RadioCard label="Non titré / Borné" description="Risque élevé" value="Terrain non titré" {...methods.register('landTenure')} />
                    </div>
                  </InputGroup>

                  <InputGroup label="Surface du terrain (m²)">
                    <input type="number" {...methods.register('landArea', { valueAsNumber: true })} className="w-full border-slate-300 rounded-lg p-2.5" placeholder="0" />
                  </InputGroup>

                  <InputGroup label="Topographie">
                    <Select {...methods.register('topography')}>
                      <option value="Plat">Plat</option>
                      <option value="Pente faible">Pente faible</option>
                      <option value="Pente forte">Pente forte</option>
                    </Select>
                  </InputGroup>

                  <div className="col-span-full grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <Checkbox label="Bornage effectué" {...methods.register('isDemarcated')} />
                    <Checkbox label="Servitudes de passage" {...methods.register('hasEasements')} />
                    <Checkbox label="Litige en cours" {...methods.register('hasDisputes')} />
                  </div>
                </FormSection>
              )}

              {/* STEP 3: BÂTI */}
              {step === 3 && (
                <FormSection title="Caractéristiques du Bâti" icon={Building2}>
                  <InputGroup label="Type de construction">
                    <Select {...methods.register('constructionType')}>
                      <option value="Béton">Béton armé</option>
                      <option value="Brique">Brique (Gasy)</option>
                      <option value="Semi-dur">Semi-dur</option>
                      <option value="Léger">Matériaux légers / Bois</option>
                    </Select>
                  </InputGroup>

                  <InputGroup label="État général">
                    <Select {...methods.register('propertyState')}>
                      <option value="Neuf">Neuf / Excellent</option>
                      <option value="Bon">Bon état</option>
                      <option value="À rafraîchir">À rafraîchir</option>
                      <option value="À rénover">Gros travaux à prévoir</option>
                    </Select>
                  </InputGroup>

                  <InputGroup label="Surface bâtie totale (m²)">
                    <input type="number" {...methods.register('builtArea', { valueAsNumber: true })} className="w-full border-slate-300 rounded-lg p-2.5" placeholder="0" />
                  </InputGroup>

                  <InputGroup label="Nombre de pièces">
                    <input type="number" {...methods.register('rooms', { valueAsNumber: true })} className="w-full border-slate-300 rounded-lg p-2.5" placeholder="0" />
                  </InputGroup>

                  <div className="col-span-full border-t border-slate-100 pt-4 mt-2">
                    <h3 className="text-sm font-semibold text-slate-900 mb-3">Équipements & Confort</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <InputGroup label="Eau">
                        <Select {...methods.register('waterSource')}>
                          <option value="JIRAMA">JIRAMA</option>
                          <option value="Puits">Puits</option>
                          <option value="Forage">Forage</option>
                          <option value="Citerne">Citerne</option>
                          <option value="Aucun">Aucun</option>
                        </Select>
                      </InputGroup>
                      <InputGroup label="Électricité">
                        <Select {...methods.register('electricitySource')}>
                          <option value="JIRAMA">JIRAMA</option>
                          <option value="Solaire">Solaire</option>
                          <option value="Mixte">Mixte</option>
                          <option value="Aucun">Aucun</option>
                        </Select>
                      </InputGroup>
                    </div>
                  </div>
                </FormSection>
              )}

              {/* STEP 4: EXTÉRIEUR & SÉCURITÉ */}
              {step === 4 && (
                <FormSection title="Extérieurs & Sécurité" icon={Trees}>
                  <div className="col-span-full grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Checkbox label="Jardin / Cour" {...methods.register('hasGarden')} />
                    <Checkbox label="Terrasse / Varangue" {...methods.register('hasTerrace')} />
                    <Checkbox label="Accès Voiture" {...methods.register('carAccess')} />
                    <Checkbox label="Garage Fermé" {...methods.register('garage')} />
                  </div>

                  <div className="col-span-full mt-4">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Dispositifs de sécurité</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <Checkbox label="Mur de clôture" {...methods.register('securityFeatures.wall')} />
                      <Checkbox label="Barbelés / Pointes" {...methods.register('securityFeatures.barbedWire')} />
                      <Checkbox label="Portail sécurisé" {...methods.register('securityFeatures.gate')} />
                      <Checkbox label="Gardiennage" {...methods.register('securityFeatures.guard')} />
                    </div>
                  </div>

                  <InputGroup label="Niveau de sécurité du quartier" className="col-span-full mt-4">
                     <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                      <RadioCard label="Sécurisé" value="Sécurisé" {...methods.register('securityLevel')} />
                      <RadioCard label="Moyen" value="Moyen" {...methods.register('securityLevel')} />
                      <RadioCard label="Insécurisé" value="Insécurisé" {...methods.register('securityLevel')} />
                      <RadioCard label="Zone rouge" value="Zone rouge" {...methods.register('securityLevel')} />
                    </div>
                  </InputGroup>
                </FormSection>
              )}

              {/* STEP 5: FINANCIER */}
              {step === 5 && (
                <FormSection title="Aspects Financiers" icon={Banknote}>
                  <InputGroup label="Loyer mensuel potentiel (Ar) - Optionnel">
                    <input type="number" {...methods.register('monthlyRent', { valueAsNumber: true })} className="w-full border-slate-300 rounded-lg p-2.5" placeholder="Ex: 1000000" />
                    <p className="text-xs text-slate-500 mt-1">Utilisé pour la méthode par capitalisation.</p>
                  </InputGroup>

                  <InputGroup label="Coût estimé des travaux (Ar) - Optionnel">
                    <input type="number" {...methods.register('estimatedWorkCost', { valueAsNumber: true })} className="w-full border-slate-300 rounded-lg p-2.5" placeholder="Ex: 20000000" />
                  </InputGroup>

                  <InputGroup label="Demande dans la zone">
                    <Select {...methods.register('demandLevel')}>
                      <option value="Faible">Faible</option>
                      <option value="Moyen">Moyen</option>
                      <option value="Fort">Fort</option>
                    </Select>
                  </InputGroup>

                  <InputGroup label="Urgence de la vente">
                    <Select {...methods.register('urgency')}>
                      <option value="Faible">Faible (Prendre son temps)</option>
                      <option value="Moyenne">Moyenne</option>
                      <option value="Élevée">Élevée (Vente rapide)</option>
                    </Select>
                  </InputGroup>
                </FormSection>
              )}

              {/* RESULTS */}
              {step === 6 && result && (
                <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500 print:animate-none">
                  
                  {/* Summary Card */}
                  <div className="bg-slate-900 text-white rounded-2xl p-8 shadow-xl relative overflow-hidden print:bg-slate-100 print:text-slate-900 print:border print:border-slate-300">
                    <div className="absolute top-0 right-0 p-32 bg-emerald-500/10 rounded-full blur-3xl -mr-16 -mt-16 print:hidden"></div>
                    <div className="relative z-10">
                      <div className="flex justify-between items-start">
                        <div>
                          <h2 className="text-slate-400 font-mono text-sm uppercase tracking-wider mb-1 print:text-slate-600">Estimation de Valeur Vénale</h2>
                          <div className="text-4xl sm:text-5xl font-bold font-mono tracking-tight text-white mb-2 print:text-slate-900">
                            {formatCurrency(result.finalEstimate.central)}
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-slate-300 print:text-slate-600">
                            <span>Min: {formatCurrency(result.finalEstimate.low)}</span>
                            <span className="w-1 h-1 bg-slate-500 rounded-full"></span>
                            <span>Max: {formatCurrency(result.finalEstimate.high)}</span>
                          </div>
                        </div>
                        <button 
                          onClick={() => window.print()}
                          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors print:hidden"
                          title="Imprimer le rapport"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Methods Comparison Chart */}
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm print:shadow-none print:border-none">
                    <h3 className="text-lg font-semibold mb-6">Comparaison des Méthodes</h3>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                          { name: 'Comparative', value: result.comparativePrice },
                          { name: 'Hédoniste', value: result.hedonicPrice },
                          ...(result.capitalizationPrice ? [{ name: 'Capitalisation', value: result.capitalizationPrice }] : []),
                        ]}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                          <YAxis hide />
                          <Tooltip 
                            cursor={{fill: '#f1f5f9'}}
                            contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                            formatter={(value: number) => formatCurrency(value)}
                          />
                          <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} barSize={60} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Analysis Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Pros */}
                    <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-6 print:bg-white print:border-slate-200">
                      <h3 className="flex items-center text-emerald-800 font-semibold mb-4">
                        <CheckCircle2 className="w-5 h-5 mr-2" />
                        Points Forts
                      </h3>
                      <ul className="space-y-2">
                        {result.pros.map((pro, i) => (
                          <li key={i} className="flex items-start text-sm text-emerald-900">
                            <span className="mr-2">•</span> {pro}
                          </li>
                        ))}
                        {result.pros.length === 0 && <li className="text-sm text-slate-500 italic">Aucun point fort majeur détecté.</li>}
                      </ul>
                    </div>

                    {/* Cons */}
                    <div className="bg-rose-50/50 border border-rose-100 rounded-xl p-6 print:bg-white print:border-slate-200">
                      <h3 className="flex items-center text-rose-800 font-semibold mb-4">
                        <ShieldAlert className="w-5 h-5 mr-2" />
                        Points de Vigilance
                      </h3>
                      <ul className="space-y-2">
                        {result.cons.map((con, i) => (
                          <li key={i} className="flex items-start text-sm text-rose-900">
                            <span className="mr-2">•</span> {con}
                          </li>
                        ))}
                        {result.cons.length === 0 && <li className="text-sm text-slate-500 italic">Aucun point de vigilance majeur.</li>}
                      </ul>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 print:bg-white">
                    <h3 className="text-slate-900 font-semibold mb-4">Recommandations Stratégiques</h3>
                    <ul className="space-y-3">
                      {result.recommendations.map((rec, i) => (
                        <li key={i} className="flex items-start text-sm text-slate-700 bg-white p-3 rounded-lg border border-slate-100 shadow-sm print:border-slate-200">
                          <span className="font-bold text-emerald-600 mr-2">#{i + 1}</span> {rec}
                        </li>
                      ))}
                      {result.recommendations.length === 0 && <li className="text-sm text-slate-500 italic">Le bien semble optimisé pour la vente en l'état.</li>}
                    </ul>
                  </div>

                  {/* Adjustments Table */}
                  <div className="border border-slate-200 rounded-xl overflow-hidden">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                        <tr>
                          <th className="px-6 py-4">Facteur d'ajustement</th>
                          <th className="px-6 py-4 text-right">Impact</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {result.adjustments.map((adj, i) => (
                          <tr key={i} className="bg-white hover:bg-slate-50/50">
                            <td className="px-6 py-3 text-slate-700">{adj.label}</td>
                            <td className={cn(
                              "px-6 py-3 text-right font-mono font-medium",
                              adj.type === 'positive' ? "text-emerald-600" : "text-rose-600"
                            )}>
                              {adj.type === 'positive' ? '+' : ''}{adj.value > 1 || adj.value < -1 ? formatCurrency(adj.value) : `${(adj.value * 100).toFixed(0)}%`}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="text-xs text-slate-400 text-center mt-8 print:text-slate-500">
                    <p>Ce rapport est une estimation automatique basée sur les données fournies et les tendances du marché d'Analamanga.</p>
                    <p>Il ne remplace pas une expertise légale réalisée par un expert foncier agréé.</p>
                  </div>

                </div>
              )}

            </div>

            {/* Footer Actions */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-between items-center">
              {step > 1 && step < 6 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex items-center px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" /> Retour
                </button>
              )}
              
              {step < 5 && (
                <button
                  type="button"
                  onClick={nextStep}
                  className="ml-auto flex items-center px-6 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors shadow-sm"
                >
                  Suivant <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              )}

              {step === 5 && (
                <button
                  type="submit"
                  className="ml-auto flex items-center px-6 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors shadow-sm"
                >
                  Calculer l'estimation
                </button>
              )}

              {step === 6 && (
                <button
                  type="button"
                  onClick={() => { setStep(1); setResult(null); methods.reset(); }}
                  className="ml-auto flex items-center px-6 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors shadow-sm"
                >
                  Nouvelle estimation
                </button>
              )}
            </div>
          </form>
        </FormProvider>
    </div>
  );
}
