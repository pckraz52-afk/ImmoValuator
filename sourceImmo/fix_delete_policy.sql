-- FIX: AJOUT DES PERMISSIONS DE SUPPRESSION ET D'INSERTION
-- Les politiques précédentes ne permettaient que la lecture et la mise à jour.
-- Il est IMPÉRATIF d'exécuter ce script dans l'éditeur SQL de Supabase pour que l'ajout et la suppression fonctionnent.

-- 1. Districts
DROP POLICY IF EXISTS "Public full access for districts" ON districts;
DROP POLICY IF EXISTS "Public read access for districts" ON districts;
DROP POLICY IF EXISTS "Public update access for districts" ON districts;
-- Autoriser TOUTES les opérations (SELECT, INSERT, UPDATE, DELETE) pour tout le monde (anon)
CREATE POLICY "Enable all access for districts" ON districts FOR ALL USING (true) WITH CHECK (true);

-- 2. Arrondissements
DROP POLICY IF EXISTS "Public full access for arrondissements" ON arrondissements;
DROP POLICY IF EXISTS "Public read access for arrondissements" ON arrondissements;
DROP POLICY IF EXISTS "Public update access for arrondissements" ON arrondissements;
CREATE POLICY "Enable all access for arrondissements" ON arrondissements FOR ALL USING (true) WITH CHECK (true);

-- 3. Cap Rates
DROP POLICY IF EXISTS "Public full access for cap_rates" ON cap_rates;
DROP POLICY IF EXISTS "Public read access for cap_rates" ON cap_rates;
DROP POLICY IF EXISTS "Public update access for cap_rates" ON cap_rates;
CREATE POLICY "Enable all access for cap_rates" ON cap_rates FOR ALL USING (true) WITH CHECK (true);
