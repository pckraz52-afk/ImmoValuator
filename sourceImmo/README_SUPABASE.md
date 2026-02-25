# Structure de la Base de Données (Supabase)

Voici la liste des tables requises pour stocker les paramètres de l'application **Immo Analamanga**.

## 1. Table `districts`
Stocke les prix de référence au m² pour chaque district.

| Champ | Type | Description |
|-------|------|-------------|
| `id` | UUID | Clé primaire |
| `name` | TEXT | Nom du district (ex: 'Antananarivo Renivohitra') |
| `base_land_price` | NUMERIC | Prix de base du terrain (Ar/m²) |
| `base_built_price` | NUMERIC | Prix de base du bâti (Ar/m²) |

## 2. Table `arrondissements`
Stocke les coefficients multiplicateurs pour les arrondissements de Tana.

| Champ | Type | Description |
|-------|------|-------------|
| `id` | UUID | Clé primaire |
| `name` | TEXT | Nom de l'arrondissement (ex: '1er Arrondissement') |
| `multiplier` | NUMERIC | Coefficient (ex: 1.5 pour +50%) |

## 3. Table `cap_rates`
Stocke les taux de capitalisation pour les différentes zones.

| Champ | Type | Description |
|-------|------|-------------|
| `id` | UUID | Clé primaire |
| `zone_name` | TEXT | Identifiant de zone ('center', 'periphery', 'remote') |
| `rate` | NUMERIC | Taux d'actualisation (ex: 0.06 pour 6%) |
| `description` | TEXT | Description lisible de la zone |

---

## Script SQL

Le fichier `supabase_schema.sql` à la racine du projet contient toutes les instructions SQL pour :
1. Créer ces tables.
2. Insérer les données initiales (celles actuellement utilisées dans l'application).
3. Configurer les politiques de sécurité (RLS) de base.

Vous pouvez copier-coller le contenu de `supabase_schema.sql` directement dans l'éditeur SQL de votre projet Supabase.
