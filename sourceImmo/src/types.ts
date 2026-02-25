export type District = string;

export type ZoneType = 'Haut quartier' | 'Mi-haut' | 'Bas-fond';

export type Accessibility =
  | 'Route pavée'
  | 'Route secondaire'
  | 'Piste carrossable'
  | 'Piste difficile / impraticable';

export type SecurityLevel = 'Sécurisé' | 'Moyen' | 'Insécurisé' | 'Zone rouge';

export type LandTenure =
  | 'Titre foncier'
  | 'Certificat foncier'
  | 'Lettre de propriété'
  | 'Terrain non titré';

export type ConstructionType = 'Béton' | 'Brique' | 'Semi-dur' | 'Léger';

export type PropertyState = 'Neuf' | 'Bon' | 'À rafraîchir' | 'À rénover';

export interface PropertyData {
  // 1. Localisation
  district: District;
  arrondissement?: string; // Only for Renivohitra
  commune: string;
  fokontany: string;
  zoneType: ZoneType;
  accessibility: Accessibility;
  proximity: {
    taxiBe: boolean;
    market: boolean;
    school: boolean;
    healthCenter: boolean;
  };
  securityLevel: SecurityLevel;
  risks: {
    flood: boolean;
    landslide: boolean;
    erosion: boolean;
  };

  // 2. Terrain et Foncier
  landTenure: LandTenure;
  landArea: number; // m2
  isDemarcated: boolean; // Bornage
  hasEasements: boolean; // Servitudes
  hasDisputes: boolean; // Litige
  topography: 'Plat' | 'Pente faible' | 'Pente forte';

  // 3. Bâti
  constructionType: ConstructionType;
  propertyState: PropertyState;
  roofType: 'Tôle' | 'Tuiles' | 'Dalle béton';
  levels: number;
  builtArea: number; // m2
  rooms: number;
  waterSource: 'JIRAMA' | 'Puits' | 'Forage' | 'Citerne' | 'Aucun';
  electricitySource: 'JIRAMA' | 'Solaire' | 'Mixte' | 'Aucun';
  sanitation: 'Fosse septique' | 'Tout-à-l\'égout' | 'Aucun';
  hasInternet: boolean;
  kitchen: 'Simple' | 'Aménagée' | 'Équipée';
  securityFeatures: {
    wall: boolean;
    barbedWire: boolean;
    gate: boolean;
    guard: boolean;
  };

  // 4. Extérieurs
  hasGarden: boolean;
  hasTerrace: boolean;
  carAccess: boolean;
  garage: boolean;

  // 5. Financier & Contexte
  monthlyRent?: number; // Ariary
  estimatedWorkCost?: number; // Ariary
  demandLevel: 'Faible' | 'Moyen' | 'Fort';
  urgency: 'Faible' | 'Moyenne' | 'Élevée';
}

export interface EstimationResult {
  comparativePrice: number;
  hedonicPrice: number;
  capitalizationPrice?: number;
  finalEstimate: {
    low: number;
    central: number;
    high: number;
  };
  adjustments: {
    label: string;
    value: number; // Percentage or absolute amount
    type: 'positive' | 'negative';
  }[];
  pros: string[];
  cons: string[];
  recommendations: string[];
}
