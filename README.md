# 🌤️ Météora

Météora est une application web de prévisions météorologiques qui permet de consulter les conditions météo d'une ville ou de sa position géographique actuelle.

Le projet a été développé avec HTML, SCSS et JavaScript, en utilisant des API externes pour récupérer les données météorologiques et les informations géographiques.

L'application utilise les API [Open-Meteo](https://open-meteo.com/) pour rechercher les villes et récupérer les données météorologiques, ainsi que [Nominatim (OpenStreetMap)](https://nominatim.org/) pour identifier le nom d'une ville à partir des coordonnées géographiques de l'utilisateur.

[🌐 Consulter l'application Météora](https://bloommethod.github.io/meteora/)

[📂 Consulter le dépôt GitHub](https://github.com/bloomMethod/meteora)

## ✨ Fonctionnalités

- 🔎 Recherche météorologique par nom de ville.
- ⌨️ Lancement d'une recherche avec la touche `Enter`.
- 📍 Géolocalisation permettant de consulter la météo de sa position actuelle.
- 🏙️ Identification et affichage du nom de la ville correspondant à la position géographique.
- 🌡️ Affichage de la température actuelle et de la température ressentie.
- 💧 Affichage du taux d'humidité.
- 💨 Affichage de la vitesse du vent.
- 🌡️ Affichage de la pression atmosphérique.
- 🌦️ Interprétation des conditions météorologiques avec des icônes et des descriptions.
- 📅 Affichage des prévisions météorologiques des cinq prochains jours.
- 🐦 Indicateur de chargement animé avec trois oiseaux illustrés en SVG.
- ☁️ Animation de nuages sur un fond de ciel bleu pendant le chargement.
- ⏱️ Durée minimale d'affichage de l'animation de chargement : une seconde.
- 📱 Animation responsive avec des dimensions adaptées aux écrans mobiles.
- ♿ Attributs d'accessibilité pour annoncer l'état de chargement et prise en compte de la préférence de réduction des animations.
- ⚠️ Gestion des villes introuvables et des erreurs de requêtes API.
- 🛡️ Gestion des erreurs de géolocalisation et utilisation d'un nom de remplacement lorsque la ville ne peut pas être identifiée.
- 📱 Interface responsive adaptée aux petits écrans.

## 🛠️ Technologies utilisées

- **HTML5** – Structure de l'application.
- **CSS3 / SCSS** – Mise en page, styles modulaires, animations et design responsive.
- **BEM** – Convention de nommage des classes CSS pour organiser les composants.
- **JavaScript (Vanilla JS)** – Gestion des événements, manipulation du DOM et appels API.
- **JavaScript ES Modules** – Organisation du code en modules indépendants.
- **SVG** – Création des illustrations des oiseaux et animation de leurs ailes.
- **Open-Meteo API** – Recherche des villes et récupération des données météorologiques.
- **Nominatim / OpenStreetMap** – Géocodage inversé pour identifier une ville à partir de coordonnées GPS.
- **Jest** – Tests automatisés des fonctions JavaScript.
- **jsdom** – Simulation d'un environnement DOM pour tester les composants d'affichage.
- **npm** – Gestion des dépendances et des scripts du projet.

## 🏗️ Architecture du projet

Le projet est organisé en plusieurs modules afin de séparer les responsabilités, faciliter la maintenance et améliorer la lisibilité du code.

### SCSS

Les styles sont répartis en plusieurs catégories :

- `abstracts/` – Variables et éléments réutilisables.
- `base/` – Styles de réinitialisation.
- `layout/` – Structure principale de l'application et styles responsive.
- `components/` – Logo, recherche, résultats météorologiques, indicateur de chargement et pied de page.

La méthodologie BEM est utilisée pour organiser les classes CSS et faciliter la maintenance des composants.

Les animations SCSS permettent notamment de faire voler les oiseaux, de faire bouger leurs ailes et de déplacer les nuages.

La compilation SCSS génère le fichier `css/styles-new.css`, utilisé par l'application.

### JavaScript

Le code JavaScript est réparti en plusieurs modules :

- `services/weatherApi.js` – Gestion des requêtes vers les API Open-Meteo et Nominatim, notamment la recherche de villes, la récupération des données météo et le géocodage inversé.
- `outils/weatherCodes.js` – Interprétation des codes météorologiques et association avec les descriptions correspondantes.
- `components/weatherView.js` – Création et affichage des informations météorologiques, des prévisions et des messages d'erreur.
- `components/loadingView.js` – Création de l'indicateur de chargement avec trois oiseaux illustrés en SVG.
- `geolocation.js` – Récupération et traitement des données météorologiques à partir des coordonnées géographiques de l'utilisateur, avec gestion du nom de ville.
- `script.js` – Point d'entrée de l'application et gestion des événements utilisateur, des recherches et du chargement.
- `script-original.js` – Conservation du script JavaScript d'origine.

Cette organisation permet de séparer les appels API, la logique métier, l'affichage et les interactions utilisateur.

## 📁 Structure du projet

```text
meteora/
│
├── avance/
│   ├── 1.jpg
│   ├── 2.jpg
│   ├── 3.jpg
│   ├── 4.jpg
│   ├── 5.jpg
│   ├── 6.jpg
│   ├── 7.jpg
│   ├── 8.jpg
│   ├── 9.jpg
│   └── 10.jpg
│
├── css/
│   ├── styles.css
│   └── styles-new.css
│
├── js/
│   ├── components/
│   │   ├── weatherView.js
│   │   └── loadingView.js
│   │
│   ├── outils/
│   │   └── weatherCodes.js
│   │
│   ├── services/
│   │   └── weatherApi.js
│   │
│   ├── geolocation.js
│   ├── script.js
│   └── script-original.js
│
├── scss/
│   ├── abstracts/
│   │   └── _variables.scss
│   │
│   ├── base/
│   │   └── _reset.scss
│   │
│   ├── components/
│   │   ├── _logo.scss
│   │   ├── _search.scss
│   │   ├── _results.scss
│   │   ├── _loading.scss
│   │   └── _footer.scss
│   │
│   ├── layout/
│   │   ├── _main.scss
│   │   ├── _container.scss
│   │   └── _responsive.scss
│   │
│   └── styles.scss
│
├── tests/
│   ├── geolocation.test.js
│   ├── loadingView.test.js
│   ├── weatherApi.test.js
│   ├── weatherCodes.test.js
│   └── weatherView.test.js
│
├── index.html
├── jest.config.cjs
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

**Remarque :** `styles.css` est conservé comme ancienne version de référence. L'application utilise actuellement `styles-new.css`, généré à partir des fichiers SCSS.

Le dossier `avance/` contient des images conservées dans le dépôt comme ressources du projet.

## 🧹 Fichiers ignorés par Git

Le projet inclut un fichier `.gitignore` afin d'exclure du suivi Git les fichiers qui ne doivent pas être versionnés.

Les éléments ignorés comprennent :

- `node_modules/` – Dépendances installées avec npm.
- `.env` et `.env.*` – Fichiers de configuration pouvant contenir des informations sensibles.
- Fichiers de logs générés par npm.
- Fichiers système tels que `.DS_Store` et `Thumbs.db`.
- Fichiers source maps générés par Sass.

Le fichier `package-lock.json`, les sources SCSS, le CSS compilé et les images du dossier `avance/` sont conservés dans le dépôt.

## 🚀 Installation et utilisation

### 1. Cloner le dépôt

```bash
git clone https://github.com/bloomMethod/meteora.git
```

### 2. Accéder au dossier du projet

```bash
cd meteora
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Lancer l'application

Ouvrez le projet avec un serveur local, par exemple l'extension Live Server de Visual Studio Code.

L'utilisation d'un serveur local est nécessaire pour le bon fonctionnement des modules JavaScript et de la géolocalisation.

La géolocalisation nécessite également l'autorisation de l'utilisateur et un contexte sécurisé (HTTPS ou localhost).

### 5. Compiler les styles SCSS

```bash
npm run sass
```

Cette commande surveille les fichiers SCSS et génère automatiquement `css/styles-new.css` lorsque des modifications sont détectées.

## 🧪 Tests automatisés

Le projet utilise **Jest** pour vérifier le bon fonctionnement des principaux modules JavaScript.

Les tests couvrent :

- L'interprétation des codes météorologiques.
- La recherche de villes et la récupération des données météo.
- La gestion des erreurs de requêtes API.
- La création des éléments HTML affichant les conditions météorologiques.
- L'affichage des prévisions météorologiques.
- La génération des messages d'erreur avec leur classe BEM.
- La récupération des données météorologiques à partir des coordonnées géographiques.
- La récupération du nom de la ville et la gestion du cas où celui-ci ne peut pas être identifié.
- La création de l'indicateur de chargement.
- La génération des trois oiseaux SVG et de leurs ailes animées.
- L'affichage du message de chargement et la présence des attributs d'accessibilité.

Pour lancer les tests :

```bash
npm test
```

Le projet dispose actuellement de **28 tests automatisés**, répartis dans **5 suites de tests**.

## 🌐 API et sources de données

Ce projet utilise deux services externes :

### Open-Meteo

https://open-meteo.com/

Utilisé pour :

- **Geocoding API** – Recherche d'une ville et récupération de ses coordonnées géographiques.
- **Forecast API** – Récupération des conditions météorologiques actuelles et des prévisions sur cinq jours.

Open-Meteo fournit des données météorologiques sans nécessiter de clé API pour l'utilisation standard de ses services.

### Nominatim — OpenStreetMap

https://nominatim.org/

Utilisé pour effectuer le géocodage inversé (*Reverse Geocoding*).

Ce service permet de convertir les coordonnées GPS obtenues grâce à la géolocalisation du navigateur en un nom de ville.

L'utilisation du service public Nominatim doit respecter sa politique d'utilisation, notamment ses limites de requêtes. Les données doivent être attribuées à OpenStreetMap.

## 🎨 Design

Météora possède une interface responsive conçue pour permettre une consultation simple et agréable des informations météorologiques, aussi bien sur ordinateur que sur mobile.

L'interface privilégie une présentation claire des informations et une navigation intuitive entre la recherche par ville et la géolocalisation.

Un indicateur de chargement animé accompagne désormais les recherches et la géolocalisation. Trois oiseaux colorés prennent leur envol dans un ciel bleu, accompagnés de nuages en mouvement, afin de rendre l'attente plus agréable.

Les dimensions de l'animation sont adaptées aux écrans mobiles et les animations respectent la préférence de réduction des mouvements de l'utilisateur.

## 👨‍💻 Auteur

Projet personnel réalisé dans le cadre du développement web front-end.

**Météora — La météo, où que vous soyez.**