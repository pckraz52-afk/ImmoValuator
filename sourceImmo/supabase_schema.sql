-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Table: districts
-- Stocke les prix de référence au m² par district
CREATE TABLE IF NOT EXISTS districts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    base_land_price NUMERIC NOT NULL DEFAULT 0, -- Prix du terrain au m² en Ariary
    base_built_price NUMERIC NOT NULL DEFAULT 0, -- Prix du bâti au m² en Ariary
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Table: arrondissements
-- Stocke les multiplicateurs pour les arrondissements d'Antananarivo Renivohitra
CREATE TABLE IF NOT EXISTS arrondissements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    multiplier NUMERIC NOT NULL DEFAULT 1.0, -- Coefficient multiplicateur (ex: 1.5)
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Table: cap_rates
-- Stocke les taux de capitalisation par zone
CREATE TABLE IF NOT EXISTS cap_rates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    zone_name TEXT NOT NULL UNIQUE, -- 'center', 'periphery', 'remote'
    rate NUMERIC NOT NULL DEFAULT 0.0, -- Taux (ex: 0.06 pour 6%)
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- --- SEED DATA (Données initiales) ---

-- Districts
INSERT INTO districts (name, base_land_price, base_built_price) VALUES
('Antananarivo Renivohitra', 400000, 1500000),
('Antananarivo Avaradrano', 150000, 1200000),
('Atsimondrano', 120000, 1100000),
('Ambohidratrimo', 100000, 1100000),
('Andramasina', 20000, 800000),
('Manjakandriana', 25000, 800000),
('Anjozorobe', 15000, 700000)
ON CONFLICT (name) DO UPDATE SET
    base_land_price = EXCLUDED.base_land_price,
    base_built_price = EXCLUDED.base_built_price;

-- Arrondissements
INSERT INTO arrondissements (name, multiplier) VALUES
('1er Arrondissement', 1.5),
('2ème Arrondissement', 1.2),
('3ème Arrondissement', 1.3),
('4ème Arrondissement', 0.9),
('5ème Arrondissement', 1.1),
('6ème Arrondissement', 0.8)
ON CONFLICT (name) DO UPDATE SET
    multiplier = EXCLUDED.multiplier;

-- Cap Rates
INSERT INTO cap_rates (zone_name, rate, description) VALUES
('center', 0.06, 'Centre Ville (Renivohitra)'),
('periphery', 0.085, 'Périphérie (Avaradrano, Atsimondrano...)'),
('remote', 0.125, 'Zones Éloignées')
ON CONFLICT (zone_name) DO UPDATE SET
    rate = EXCLUDED.rate;

-- --- POLICIES (Sécurité RLS - Optionnel mais recommandé) ---
-- Active RLS
ALTER TABLE districts ENABLE ROW LEVEL SECURITY;
ALTER TABLE arrondissements ENABLE ROW LEVEL SECURITY;
ALTER TABLE cap_rates ENABLE ROW LEVEL SECURITY;

-- Politique de lecture publique (tout le monde peut lire les paramètres pour l'estimation)
CREATE POLICY "Public read access for districts" ON districts FOR SELECT USING (true);
CREATE POLICY "Public read access for arrondissements" ON arrondissements FOR SELECT USING (true);
CREATE POLICY "Public read access for cap_rates" ON cap_rates FOR SELECT USING (true);

-- Politique d'écriture (réservée aux admins - à configurer selon votre auth)
-- Pour l'instant, on permet l'anonyme pour le développement si besoin, ou on restreint.
-- Ici, on laisse ouvert pour l'exemple, mais en prod il faudrait 'auth.role() = ''service_role''' ou similaire.
CREATE POLICY "Public update access for districts" ON districts FOR UPDATE USING (true);
CREATE POLICY "Public update access for arrondissements" ON arrondissements FOR UPDATE USING (true);
CREATE POLICY "Public update access for cap_rates" ON cap_rates FOR UPDATE USING (true);
