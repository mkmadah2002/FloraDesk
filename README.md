# FloraDesk

FloraDesk est un petit tableau de bord de gestion de stock pour une pépinière ou une jardinerie. Il permet de parcourir, rechercher, trier, ajouter, modifier et supprimer les plantes du stock. Il affiche aussi les chiffres clés de l'inventaire et la météo actuelle de n'importe quelle ville du Maroc.

**Démo en ligne :** https://floradesk-jx2w.netlify.app

---

## Fonctionnalités

### Tableau de bord
- **Nombre total de références** : le nombre de plantes actuellement en stock (quantité > 0).
- **Quantité globale** : le nombre total d'unités dans tout l'inventaire.
- **Valeur de l'inventaire** : la valeur totale du stock en dirhams marocains (`quantité × prix`).
- **Météo** : choisissez une ville marocaine pour voir la température, la vitesse du vent, la probabilité de pluie et l'humidité.

### Inventaire
- **Cartes de plantes** avec le nom, le nom scientifique, le prix, la catégorie et la quantité.
- **Alerte de stock bas** : les plantes avec 5 unités ou moins affichent un badge rouge *« Stock critique »*.
- **Filtre par catégorie** : Aromatique, Plante d'intérieur, Arbre fruitier, Succulente, Plante ornementale.
- **Recherche** par nom de plante pendant la saisie.
- **Tri** de A à Z, de Z à A, par prix (croissant ou décroissant) ou par quantité.
- **Ajout** d'une plante via un formulaire qui vérifie les données saisies.
- **Modification** d'une plante via un formulaire pré-rempli.
- **Suppression** d'une plante après confirmation.

### Sauvegarde des données
Lors de la première visite, l'application charge 120 plantes d'exemple depuis `public/plants.json` et les enregistre dans le `localStorage` du navigateur. Ensuite, chaque ajout, modification ou suppression est enregistré localement : vos changements restent après un rechargement de la page, mais uniquement dans ce navigateur.

---

## Technologies

| Outil | Rôle |
| --- | --- |
| [Vite](https://vite.dev/) | Serveur de développement et bundler |
| [Tailwind CSS v4](https://tailwindcss.com/) | Styles (via `@tailwindcss/vite`) |
| JavaScript natif (modules ES) | Logique de l'application, sans framework |
| [Open-Meteo](https://open-meteo.com/) | API de géocodage et de météo (sans clé) |
| [CountriesNow](https://countriesnow.space/) | Liste des villes du Maroc |

---

## Structure du projet

```
FloraDesk/
├── index.html               # Mise en page : tableau de bord, inventaire, formulaires et fenêtres
├── public/
│   ├── plants.json          # Données d'exemple (120 plantes)
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── main.js              # Point d'entrée qui relie tous les modules
│   ├── style.css            # Import de Tailwind
│   ├── assets/              # Icônes SVG (météo et interface)
│   └── js/
│       ├── afficherCard.js  # Affichage des cartes de plantes
│       ├── ajuterplant.js   # Formulaire d'ajout et vérification des données
│       ├── modification.js  # Formulaire de modification
│       ├── deleat.js        # Fenêtre de confirmation de suppression
│       ├── filterbycat.js   # Filtre par catégorie
│       ├── reserchplant.js  # Recherche par nom
│       ├── sortplants.js    # Tri
│       ├── statistics.js    # Chiffres du tableau de bord
│       ├── weather.js       # Liste des villes et météo
│       ├── setLocal.js      # Lecture/écriture dans le localStorage
│       └── httprequst/
│           └── getData.js   # Chargement de plants.json
├── vite.config.ts
└── package.json
```

---

## Démarrage

### Prérequis
- [Node.js](https://nodejs.org/) 20 ou plus récent
- npm

### Installation et lancement

```bash
git clone https://github.com/mkmadah2002/FloraDesk.git
cd FloraDesk
npm install
npm run dev
```

### Scripts disponibles

| Commande | Description |
| --- | --- |
| `npm run dev` | Lance le serveur de développement avec rechargement automatique |
| `npm run build` | Génère la version de production dans `dist/` |
| `npm run preview` | Sert la version de production en local |

> Pour revenir aux données d'exemple, supprimez la clé `data` du `localStorage` de votre navigateur (Outils de développement → Application → Local Storage), puis rechargez la page.

---

##Modèle de données d'une plante

Chaque plante dans `plants.json` (et dans le `localStorage`) a cette forme :

```json
{
  "id": "plt-001",
  "name": "Menthe Verte",
  "scientificName": "Mentha spicata",
  "category": "Aromatique",
  "exposition": "Mi-ombre",
  "watering": "Fréquent",
  "quantity": 46,
  "price": 15,
  "image": "https://images.unsplash.com/..."
}
```

| Champ | Valeurs autorisées |
| --- | --- |
| `category` | `Aromatique`, `Plante d'intérieur`, `Arbre fruitier`, `Succulente`, `Plante ornementale` |
| `exposition` | `Plein soleil`, `Lumière indirecte`, `Mi-ombre`, `Ombre` |
| `watering` | `Fréquent`, `Modéré`, `Faible` |
| `quantity` | Nombre entier ≥ 0 |
| `price` | Nombre entier ≥ 1 (en DH) |

---

## ☁️ Déploiement

Le site est déployé sur **Netlify** :

- **Commande de build :** `npm run build`
- **Dossier publié :** `dist`
