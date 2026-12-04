# THE HUMANITY CROSSING

### Défi Getlink Eurotunnel · Nuit de l'Info

**Une traversée interactive sous la Manche, conçue pour rester utile lorsque la connexion ralentit ou disparaît.**

[Défi officiel](https://nuitdelinfo.com/defis/01a212bd-b506-78ad-bfbb-aefd13f4b66c) ·
[Dépôt GitHub](https://github.com/Meleknagat/Tunnel_project) ·
[Guide pour le jury](./JURY-START-HERE.md) ·
[Dossier de présentation](./docs/presentation-jury.md)

> **Démo Vercel :** [Ajouter ici l'URL publique de la démo avant publication]
>
> Pour vérifier le hors-ligne, ouvrez d'abord la démo sur Internet et attendez la mise en cache des
> ressources. Gardez le même navigateur et le même appareil, coupez ensuite la connexion et rechargez
> la page. Une première visite sans réseau ne peut pas télécharger les fichiers manquants.

---

## Présentation

Le défi **« Mission sous la Manche »** porte sur la résilience et l'expérience utilisateur pendant
une traversée où le réseau peut être instable. **THE HUMANITY CROSSING** transforme cette contrainte
en un parcours immersif : le visiteur explore la carte du détroit, rejoint un tunnel ferroviaire en
3D ou en 2D et accède à des activités familiales.

Le module est conçu pour s'effacer lorsque la connexion est stable et prendre le relais lorsque le
réseau devient dégradé ou indisponible. Il ne dépend pas d'une API cloud pour le contenu principal,
le tunnel ou les activités.

> Le dépôt contient l'expérience et son comportement d'intégration. **Le site Getlink hôte n'est pas
> inclus ici** : l'intégration et son test sur le site final doivent être effectués dans cet
> environnement. Ne présentez la démo Vercel comme prête qu'après avoir vérifié son URL de production,
> son service worker et son parcours hors ligne.

## Parcours visiteur

1. **Invitation à embarquer** — une introduction immersive, sans faire de la coupure réseau le
   message d'accueil.
2. **Carte 2D en quatre étapes** — découverte du détroit, de l'itinéraire, de la coupe sous le fond
   marin et de la descente vers le tunnel.
3. **Transition vers le tunnel** — une courte séquence d'environ deux secondes avant l'ouverture du
   tunnel.
4. **Traversée interactive** — déplacement, progression, repères, commandes de caméra et
   événements. Le train atteint le portail après environ quatre secondes de déplacement à vitesse
   normale dans la scène.
5. **Pause en famille** — activités accessibles depuis le tunnel, sans quitter le parcours.
6. **Reconnexion** — après le retour d'une connexion stable, le module se retire afin de laisser la
   place au site hôte; la progression est sauvegardée et mise en pause.

La traversée réelle dure environ 35 minutes. Les durées de l'expérience numérique sont simulées et
raccourcies afin de rendre le parcours et les événements démontrables.

## Les cinq événements du défi

Les événements conservent les numéros officiels du défi. Leur ordre d'apparition dans le trajet suit
la progression géographique et peut différer de l'ordre numérique.

| Événement officiel | Réaction de l'expérience |
|---|---|
| **1 — Remous sous la Manche** | Secousse légère de l'interface et de la caméra; une option de mouvement réduit est prévue. |
| **2 — Passage dans le tunnel** | Passage de l'interface au thème sombre. |
| **3 — Contrôle britannique** | Passage de l'interface en anglais. |
| **4 — Retour côté français** | Retour de l'interface en français. |
| **5 — Pause en famille** | Ouverture de l'espace d'activités hors connexion. |

## Activités familiales

Le centre familial rassemble sept activités bilingues :

- **Chasse au trésor** — retrouver des balises liées au tunnel.
- **Quiz France–Royaume-Uni** — questions à plusieurs niveaux.
- **Construction du passage** — assembler les éléments du projet.
- **Mémoire** — retrouver les paires.
- **Emergency Protocol** — choisir les réponses adaptées à des situations.
- **Train Control** — prendre des décisions dans des scénarios ferroviaires.
- **Tunnel Survey** — explorer des points d'intérêt et répondre à des questions.

Les scores, découvertes et progressions de jeu sont conservés localement lorsque le stockage du
navigateur est disponible.

## Choix techniques

| Domaine | Technologies | Rôle |
|---|---|---|
| Interface | React 19, JavaScript ES modules | Composants d'interface et logique de l'expérience. |
| Build et développement | Vite 8 | Serveur de développement, compilation et aperçu de production. |
| 3D temps réel | Three.js, React Three Fiber, Drei | Rendu du tunnel, de ses équipements et des interactions 3D. |
| Effets visuels | `postprocessing`, React Three Postprocessing | Traitement visuel de la scène 3D. |
| Animations d'interface | GSAP | Transitions ciblées et animations de panneaux. |
| Modèles 3D | GLB locaux, glTF Transform, Meshopt | Modèles générés par le projet et optimisés pour leur diffusion locale. |
| Fonctionnement hors ligne | Service worker, Cache Storage | Préchargement et service des ressources de l'application. |
| Données locales | IndexedDB, `localStorage` pour l'idée Journey 2046 | Sauvegarde sur l'appareil, sans compte utilisateur. |
| Son | Web Audio API | Effets sonores optionnels, désactivés par défaut. |

Le projet n'utilise pas d'API distante pour fournir les contenus essentiels du parcours et des jeux.
Les polices et modèles inclus dans le build sont locaux; les fichiers GLB peuvent être régénérés
avec `npm run assets`.

## Architecture hors ligne

```text
Navigateur
│
├── Service worker (production)
│   ├── Cache Storage versionné
│   │   ├── application et traductions
│   │   ├── scène 3D et modèles GLB
│   │   ├── composants de jeux
│   │   └── icônes et ressources
│   └── navigation : réseau avec délai limité → shell en cache si nécessaire
│
├── Moniteur de connexion
│   └── endpoint /ping.txt non mis en cache
│
└── IndexedDB
    └── préférences, progression de traversée et résultats
```

### Mise en cache

- Au build, Vite produit un manifeste des ressources et les répartit par groupes : `app`,
  `scene3d`, `models`, `games` et `icons`.
- Le service worker de production précache ces fichiers un par un et conserve la version courante
  ainsi que la précédente pendant une mise à jour.
- Les fichiers statiques déjà présents sont servis depuis Cache Storage en priorité.
- Pour les navigations, le service worker essaie le réseau pendant un délai limité, puis utilise le
  shell en cache si la requête échoue ou prend trop de temps.
- L'écran de préparation disponible dans l'application vérifie les ressources mises en cache. Une
  préparation incomplète doit être résolue avant de compter sur le mode hors ligne.
- Une première visite en ligne est indispensable pour télécharger les ressources. Le serveur
  `npm run dev` ne valide pas le service worker; utilisez le build de production pour un essai
  hors ligne.

### Détection de connexion

Le navigateur peut signaler `online` sans garantir qu'un serveur est joignable. L'application
complète donc les événements du navigateur par un petit appel réseau à `/ping.txt`, volontairement
non mis en cache.

- États suivis : **en ligne**, **dégradé**, **hors ligne**, **reconnexion**.
- Une réponse lente de plus de 2,5 secondes indique un réseau dégradé.
- Le contrôle réseau expire après 5 secondes.
- En état sain, le contrôle se répète environ toutes les 30 secondes; en difficulté, les reprises
  suivent un délai progressif de 4, 8, 15 puis 30 secondes.
- Lorsqu'une connexion stable est confirmée, l'expérience locale se retire et la progression est
  sauvegardée.

### Sauvegarde locale

IndexedDB conserve les préférences, l'état de la traversée et la progression des activités. Si le
stockage local est bloqué ou indisponible, l'application peut continuer sans persistance; elle
signale alors que la sauvegarde ne peut pas être garantie. L'idée finale de la fonctionnalité bonus
Journey to 2046 utilise une clé `localStorage` indépendante.

## Accessibilité et compatibilité

- Parcours utilisable au clavier et commandes adaptées aux écrans tactiles.
- Préférence de mouvement réduit et possibilité de désactiver le son.
- Vues 2D disponibles lorsque la 3D n'est pas souhaitée ou utilisable.
- Textes et contrôles disponibles en français et en anglais.
- Progression enregistrée sur l'appareil, sans création de compte.

La prise en charge du mouvement réduit, du clavier et des vues 2D est implémentée. **Aucun audit
complet avec lecteur d'écran n'est revendiqué à ce stade.**

## Démarrer le projet

### Prérequis

- Node.js et npm installés.
- Accès au dépôt GitHub.

### Build et aperçu de production

```powershell
git clone https://github.com/Meleknagat/Tunnel_project.git
cd Tunnel_project
npm install
npm run build
npm run preview
```

Vite indique l'adresse locale de l'aperçu, habituellement `http://localhost:4173`.
Le service worker est activé dans le build de production.

### Développement

```powershell
npm install
npm run dev
```

Le mode développement n'enregistre pas le service worker. Des paramètres de simulation permettent
d'examiner l'interface :

- `?offlinePreview` — simuler l'entrée hors ligne en développement.
- `?degradedPreview` — simuler l'état dégradé en développement.
- `&dev` — afficher le panneau de test des événements.

Ces paramètres vérifient des états d'interface; ils ne constituent pas une preuve de fonctionnement
hors ligne de production ni un test de réseau réel.

### Régénérer les modèles 3D

```powershell
npm run assets
```

Cette commande régénère les modèles GLB locaux. Les fichiers générés sont inclus dans le dépôt; la
commande n'est pas nécessaire pour un build normal.

## Validation et limites connues

Les résultats détaillés sont conservés dans [`docs/offline-test-results.md`](./docs/offline-test-results.md).

**Déjà vérifié dans les sessions de test documentées :**

- `npm run build` réussit.
- Le shell de production et le tunnel ont déjà été rechargés depuis le cache hors ligne.
- Une latence de 3 secondes a été émulée dans Chromium : l'interface a détecté l'état dégradé.
- Après rétablissement d'une connexion rapide, l'état est revenu en ligne et le module s'est retiré.
- En aperçu local, le parcours dégradé a été suivi de la carte jusqu'au tunnel et le canvas 3D s'est chargé.
- Des contrôles navigateur ont couvert des interactions de jeux, la persistance, le français, l'anglais
  et l'affichage mobile.

**À valider avant une présentation publique comme intégration complète :**

- Remplacer le lien Vercel ci-dessus et vérifier le déploiement de production sur cette URL.
- Valider l'intégration et le retour au site dans le véritable environnement hôte; le site hôte n'est
  pas fourni dans ce dépôt.
- Effectuer un test complet de coupure et de reconnexion sur l'URL publique, après préparation du cache.
- Tester sur un réseau mobile réellement dégradé; l'essai de latence réalisé était une émulation
  Chromium.
- Compléter un audit avec lecteur d'écran.

Le build signale également un chunk 3D important. La scène est chargée à la demande; l'avertissement
de taille reste à suivre pour les appareils à faibles performances ou à bande passante limitée.

## Fonctionnalité bonus : HUMANITY 2046

Après la traversée, l'application propose des expériences facultatives autour du thème HUMANITY 2046 :

- un musée interactif reliant ingénierie, mobilité et coopération;
- **Journey to 2046**, une chronologie bilingue de 2006 à 2046, avec sources pour les jalons
  historiques et scénarios futurs explicitement présentés comme possibles, ambitieux ou spéculatifs.

Ces modules sont des bonus et ne remplacent pas les exigences du défi Getlink. L'ouverture de Journey
to 2046 après un rechargement hors ligne n'a pas encore été vérifiée.

## Structure du dépôt

```text
src/
├── main.jsx
├── lib/
│   ├── offline/                  Service worker client, réseau, cache et IndexedDB
│   ├── sound.js                 Effets sonores Web Audio facultatifs
│   └── webgl.js                 Détection de la prise en charge WebGL
└── features/humanity-crossing/
    ├── HumanityCrossing.jsx     Racine du module et gestion des états réseau
    ├── state/                   État applicatif et contrôleur de traversée
    ├── data/                    Événements, traductions, jeux et contenus
    ├── components/              Carte, tunnel UI, HUD, arrivée et musée
    ├── scene/                   Scène 3D, modèles, éclairage et caméra
    ├── family/                  Centre et sept activités
    └── fonts/                   Polices locales

public/
├── sw.js                        Service worker de production
└── assets/channel-crossing/     Modèles GLB locaux du tunnel

docs/
├── requirements-mapping.md      Exigences du défi et état de validation
├── offline-test-results.md      Procédures, résultats et limites des tests
├── sources.md                   Références documentaires et licences d'actifs
├── design-direction.md          Direction artistique
├── presentation-jury.md         Contenu détaillé et notes pour la présentation
└── prompt-presentation-jury.md  Prompt prêt à copier pour générer un diaporama
```

## Documents utiles

- [Guide de démarrage pour le jury](./JURY-START-HERE.md) — liens de démo, étapes de test, GitHub et vidéo.
- [Présentation détaillée au jury](./docs/presentation-jury.md) — diapositives, notes orales, architecture et limites.
- [Prompt de diaporama animé](./docs/prompt-presentation-jury.md).
- [Correspondance avec les exigences du défi](./docs/requirements-mapping.md).
- [Résultats des tests hors ligne](./docs/offline-test-results.md).
- [Sources et références](./docs/sources.md).
- [Direction artistique](./docs/design-direction.md).

## Crédits et références

- Défi officiel : [Getlink Eurotunnel — Mission sous la Manche](https://nuitdelinfo.com/defis/01a212bd-b506-78ad-bfbb-aefd13f4b66c).
- Informations techniques et sources de faits : voir [`docs/sources.md`](./docs/sources.md).
- Polices incluses localement : Barlow, Barlow Condensed et IBM Plex Mono; licences et provenance
  détaillées dans `docs/sources.md`.
- Les modèles 3D du tunnel sont générés par le projet avec `scripts/build-assets.mjs`.
