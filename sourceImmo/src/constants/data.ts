import { District } from '../types';

// Base prices per m2 (Land and Built) in Ariary
// These are estimates for the simulation based on typical Analamanga market values
export const BASE_PRICES: Record<District, { land: number; built: number }> = {
  'Antananarivo Renivohitra': { land: 400_000, built: 1_500_000 },
  'Antananarivo Avaradrano': { land: 150_000, built: 1_200_000 },
  'Atsimondrano': { land: 120_000, built: 1_100_000 },
  'Ambohidratrimo': { land: 100_000, built: 1_100_000 },
  'Andramasina': { land: 20_000, built: 800_000 },
  'Manjakandriana': { land: 25_000, built: 800_000 },
  'Anjozorobe': { land: 15_000, built: 700_000 },
};

// Arrondissement multipliers for Renivohitra
export const ARRONDISSEMENT_MULTIPLIERS: Record<string, number> = {
  '1er Arrondissement': 1.5, // Analakely, etc.
  '2ème Arrondissement': 1.2,
  '3ème Arrondissement': 1.3,
  '4ème Arrondissement': 0.9,
  '5ème Arrondissement': 1.1,
  '6ème Arrondissement': 0.8, // Ambohimanarina (often flood prone parts)
};

// Cap rates
export const CAP_RATES = {
  center: 0.06, // 6%
  periphery: 0.085, // 8.5%
  remote: 0.125, // 12.5%
};

export const DISTRICTS: District[] = [
  'Antananarivo Renivohitra',
  'Antananarivo Avaradrano',
  'Atsimondrano',
  'Ambohidratrimo',
  'Andramasina',
  'Manjakandriana',
  'Anjozorobe',
];

export const ARRONDISSEMENTS = [
  '1er Arrondissement',
  '2ème Arrondissement',
  '3ème Arrondissement',
  '4ème Arrondissement',
  '5ème Arrondissement',
  '6ème Arrondissement',
];
