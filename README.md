# 🌤️ Météora

Météora est une application web de prévisions météorologiques qui permet de consulter les conditions météo d'une ville ou de sa position géographique actuelle.

Le projet a été développé avec HTML, SCSS et JavaScript, en utilisant des API externes pour récupérer les données météorologiques et les informations géographiques.

Le projet utilise les API [Open-Meteo](https://open-meteo.com/) pour rechercher les villes et récupérer les données météorologiques.

[Consulter le dépôt Météora](https://bloommethod.github.io/meteora/)

## ✨ Fonctionnalités

- 🔎 Recherche météorologique par nom de ville.
- ⌨️ Lancement d'une recherche avec la touche `Enter`.
- 🌡️ Affichage de la température actuelle et de la température ressentie.
- 💧 Affichage du taux d'humidité.
- 💨 Affichage de la vitesse du vent.
- 🌡️ Affichage de la pression atmosphérique.
- 🌦️ Interprétation des conditions météorologiques avec des icônes et des descriptions.
- 📅 Affichage des prévisions météorologiques des cinq prochains jours.
- ⚠️ Gestion des villes introuvables et des erreurs de requêtes API.
- 📱 Interface responsive adaptée aux petits écrans.

## 🛠️ Technologies utilisées

- **HTML5** – Structure de l'application.
- **CSS3 / SCSS** – Mise en page, styles modulaires et design responsive.
- **BEM** – Convention de nommage des classes CSS pour organiser les composants.
- **JavaScript (Vanilla JS)** – Gestion des événements, manipulation du DOM et appels API.
- **Open-Meteo API** – Recherche des villes et récupération des données météorologiques.
- **Jest** – Tests automatisés des fonctions JavaScript.
- **jsdom** – Simulation d'un environnement DOM pour tester les composants d'affichage.
- **npm** – Gestion des dépendances et des scripts du projet.

## 🏗️ Architecture du projet

Le projet est organisé en plusieurs modules afin de séparer les responsabilités et de faciliter la maintenance.

### SCSS

Les styles sont répartis en plusieurs catégories :

- `abstracts/` – Variables et éléments réutilisables.
- `base/` – Styles de réinitialisation.
- `layout/` – Structure principale de l'application et styles responsive.
- `components/` – Logo, recherche, résultats météorologiques et pied de page.

La compilation SCSS génère le fichier `css/styles-new.css`, utilisé par l'application.

### JavaScript

Le code JavaScript est réparti en plusieurs modules :

- `services/weatherApi.js` – Gestion des requêtes vers les API Open-Meteo.
- `outils/weatherCodes.js` – Interprétation des codes météorologiques.
- `components/weatherView.js` – Création et affichage des informations météorologiques et des messages d'erreur.
- `script.js` – Point d'entrée de l'application et gestion des événements utilisateur.
- `script-original.js` – Conservation du script JavaScript d'origine.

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
│   │   └── weatherView.js
│   ├── outils/
│   │   └── weatherCodes.js
│   ├── services/
│   │   └── weatherApi.js
│   ├── script.js
│   └── script-original.js
│
├── scss/
│   ├── abstracts/
│   │   └── _variables.scss
│   ├── base/
│   │   └── _reset.scss
│   ├── components/
│   │   ├── _logo.scss
│   │   ├── _search.scss
│   │   ├── _results.scss
│   │   └── _footer.scss
│   ├── layout/
│   │   ├── _main.scss
│   │   ├── _container.scss
│   │   └── _responsive.scss
│   └── styles.scss
│
├── tests/
│   ├── weatherCodes.test.js
│   ├── weatherApi.test.js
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

Ouvrez `index.html` avec un serveur local, par exemple l'extension Live Server de VS Code.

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
- L'affichage des prévisions sur cinq jours.
- La génération des messages d'erreur avec leur classe BEM.

Pour lancer les tests :

```bash
npm test
```

Le projet dispose actuellement de **20 tests automatisés**, répartis dans trois suites de tests.

## 🌐 API

Ce projet utilise les API [Open-Meteo](https://open-meteo.com/) :

- **Geocoding API** – Recherche d'une ville et récupération de ses coordonnées géographiques.
- **Forecast API** – Récupération des conditions météorologiques actuelles et des prévisions sur cinq jours.

Open-Meteo fournit des données météorologiques sans nécessiter de clé API pour l'utilisation standard de ses services.

## 🎨 Design

Météora possède une interface responsive conçue pour permettre une consultation simple et agréable des informations météorologiques, aussi bien sur ordinateur que sur mobile.

## 👨‍💻 Auteur

Projet personnel réalisé dans le cadre du développement web front-end.
