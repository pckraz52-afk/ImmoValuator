import { PropertyData, EstimationResult, District } from '../types';

export function calculateEstimation(
  data: PropertyData,
  basePrices: Record<District, { land: number; built: number }>,
  arrondissementMultipliers: Record<string, number>,
  capRates: { center: number; periphery: number; remote: number }
): EstimationResult {
  const adjustments: { label: string; value: number; type: 'positive' | 'negative' }[] = [];
  const pros: string[] = [];
  const cons: string[] = [];
  const recommendations: string[] = [];

  // --- 1. Comparative Method ---
  
  // Base Price Calculation
  let baseLandPrice = basePrices[data.district].land;
  let baseBuiltPrice = basePrices[data.district].built;

  // Arrondissement adjustment (Renivohitra only)
  if (data.district === 'Antananarivo Renivohitra' && data.arrondissement) {
    const multiplier = arrondissementMultipliers[data.arrondissement] || 1;
    baseLandPrice *= multiplier;
    // Built price is less affected by location than land, but still affected
    baseBuiltPrice *= 1 + (multiplier - 1) * 0.5; 
  }

  let landValue = baseLandPrice * data.landArea;
  let builtValue = baseBuiltPrice * data.builtArea;
  
  let comparativeValue = landValue + builtValue;

  // --- Adjustments (Comparative) ---

  // Tenure
  let tenureMod = 0;
  if (data.landTenure === 'Titre foncier') {
    tenureMod = 0.25; // +25%
    pros.push('Titre foncier : Sécurité juridique maximale');
  } else if (data.landTenure === 'Certificat foncier') {
    tenureMod = 0.10; // +10%
    pros.push('Certificat foncier : Bonne sécurité');
  } else if (data.landTenure === 'Terrain non titré') {
    tenureMod = -0.30; // -30%
    cons.push('Terrain non titré : Forte décote et risque juridique');
    recommendations.push('Entamer une procédure de régularisation foncière pour valoriser le bien.');
  }
  adjustments.push({ label: `Statut foncier (${data.landTenure})`, value: tenureMod, type: tenureMod >= 0 ? 'positive' : 'negative' });

  // Zone & Risks
  let zoneMod = 0;
  if (data.zoneType === 'Haut quartier') {
    zoneMod += 0.15;
    pros.push('Localisation en hauteur (Haut quartier)');
  } else if (data.zoneType === 'Bas-fond') {
    zoneMod -= 0.20;
    cons.push('Zone de bas-fond : Moins-value structurelle');
  }

  if (data.risks.flood) {
    zoneMod -= 0.40; // Heavy penalty for flooding in Tana
    cons.push('Risque d\'inondation majeur');
    recommendations.push('Prévoir des travaux de remblai ou d\'assainissement si possible.');
  }
  if (data.risks.erosion || data.risks.landslide) {
    zoneMod -= 0.25;
    cons.push('Risques géologiques (érosion/glissement)');
  }
  adjustments.push({ label: 'Zone & Risques', value: zoneMod, type: zoneMod >= 0 ? 'positive' : 'negative' });

  // Accessibility
  let accessMod = 0;
  if (data.accessibility === 'Route pavée' || data.accessibility === 'Route secondaire') { // Bitumée/Pavée
    accessMod += 0.15;
    pros.push('Bonne accessibilité routière');
  } else if (data.accessibility === 'Piste difficile / impraticable') {
    accessMod -= 0.35;
    cons.push('Accès très difficile (piste)');
  }
  adjustments.push({ label: `Accessibilité (${data.accessibility})`, value: accessMod, type: accessMod >= 0 ? 'positive' : 'negative' });

  // Construction Quality
  let constructionMod = 0;
  if (data.constructionType === 'Béton' && data.propertyState === 'Bon') {
    constructionMod += 0.20;
    pros.push('Construction solide en béton');
  } else if (data.constructionType === 'Léger' || data.constructionType === 'Semi-dur') {
    constructionMod -= 0.15;
  }
  if (data.propertyState === 'À rénover') {
    constructionMod -= 0.20;
    cons.push('État nécessitant rénovation');
    recommendations.push('Des travaux de rafraîchissement pourraient augmenter la valeur de 15%.');
  }
  adjustments.push({ label: 'Qualité du bâti', value: constructionMod, type: constructionMod >= 0 ? 'positive' : 'negative' });

  // Security
  let securityMod = 0;
  if (data.securityLevel === 'Sécurisé') {
    securityMod += 0.10;
  } else if (data.securityLevel === 'Zone rouge' || data.securityLevel === 'Insécurisé') {
    securityMod -= 0.20;
    cons.push('Zone à risque sécuritaire');
  }
  adjustments.push({ label: 'Niveau de sécurité', value: securityMod, type: securityMod >= 0 ? 'positive' : 'negative' });

  // Apply Comparative Adjustments
  const totalComparativeMod = 1 + tenureMod + zoneMod + accessMod + constructionMod + securityMod;
  comparativeValue = comparativeValue * totalComparativeMod;

  // --- 2. Hedonic Method (Simplified Scoring) ---
  // We start with the comparative value and refine it based on specific amenities
  let hedonicValue = comparativeValue;
  let hedonicScore = 0; // -1 to +1 scale roughly

  // Amenities
  if (data.waterSource === 'JIRAMA') hedonicScore += 0.05;
  if (data.electricitySource === 'JIRAMA' || data.electricitySource === 'Solaire') hedonicScore += 0.05;
  if (data.hasInternet) hedonicScore += 0.02;
  if (data.hasGarden) {
    hedonicScore += 0.08;
    pros.push('Jardin privatif');
  }
  if (data.carAccess && data.garage) {
    hedonicScore += 0.10;
    pros.push('Garage et accès voiture');
  } else if (!data.carAccess) {
    hedonicScore -= 0.15; // Major penalty in Tana for no car access
    cons.push('Pas d\'accès voiture direct');
  }

  // Topography specific
  if (data.topography === 'Pente forte') hedonicScore -= 0.10; // Cost of building/retaining walls

  hedonicValue = hedonicValue * (1 + hedonicScore);


  // --- 3. Capitalization Method ---
  let capValue: number | undefined;
  if (data.monthlyRent && data.monthlyRent > 0) {
    const annualRent = data.monthlyRent * 12;
    let capRate = capRates.center;
    
    if (data.district === 'Antananarivo Renivohitra') {
        capRate = capRates.center;
    } else if (['Ambohidratrimo', 'Antananarivo Avaradrano', 'Atsimondrano'].includes(data.district)) {
        capRate = capRates.periphery;
    } else {
        capRate = capRates.remote;
    }
    
    // Adjust cap rate based on risk
    if (data.landTenure === 'Terrain non titré') capRate += 0.02; // Higher risk = higher yield expected
    if (data.risks.flood) capRate += 0.03;

    capValue = annualRent / capRate;
  }

  // --- Final Synthesis ---
  // Weighted average: Comparative (50%), Hedonic (30%), Cap (20% if exists, else 0)
  let finalCentral = 0;
  if (capValue) {
    finalCentral = (comparativeValue * 0.5) + (hedonicValue * 0.3) + (capValue * 0.2);
  } else {
    finalCentral = (comparativeValue * 0.6) + (hedonicValue * 0.4);
  }

  // Work cost deduction
  if (data.estimatedWorkCost) {
    finalCentral -= data.estimatedWorkCost;
    adjustments.push({ label: 'Coût des travaux estimés', value: -data.estimatedWorkCost, type: 'negative' });
  }

  return {
    comparativePrice: Math.round(comparativeValue),
    hedonicPrice: Math.round(hedonicValue),
    capitalizationPrice: capValue ? Math.round(capValue) : undefined,
    finalEstimate: {
      low: Math.round(finalCentral * 0.9),
      central: Math.round(finalCentral),
      high: Math.round(finalCentral * 1.1),
    },
    adjustments,
    pros,
    cons,
    recommendations,
  };
}
