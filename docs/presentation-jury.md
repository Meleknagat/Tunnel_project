# THE HUMANITY CROSSING
## Dossier de présentation au jury — Défi Getlink Eurotunnel

**Défi :** « Mission sous la Manche » — Nuit de l'Info  
**Thème :** résilience et expérience utilisateur  
**Durée conseillée :** 5 minutes, suivies d'une courte démonstration  
**Public :** jury technique et non technique  

> Ce document rassemble le contenu du diaporama, les notes orales, les détails d'architecture hors ligne, les résultats vérifiés et les limites à présenter honnêtement. Il décrit le code présent dans ce dépôt; il ne prétend pas que le module est déjà déployé ou intégré au site Getlink.

---

## Résumé en une phrase

**THE HUMANITY CROSSING transforme une connexion indisponible ou trop lente en une traversée interactive sous la Manche, avec une carte, un tunnel 3D et des activités familiales qui peuvent continuer depuis les ressources conservées sur l'appareil.**

## Proposition de valeur

Le défi demande de préserver l'utilité, la compréhension et le plaisir d'une application pendant une traversée où le réseau peut être fortement dégradé ou coupé. Notre réponse est une expérience locale qui prend le relais du site hôte lorsque la connexion n'est plus stable, sans faire de la panne le message d'accueil : le visiteur est invité à embarquer, découvre l'itinéraire, traverse le tunnel et peut jouer.

---

# Diaporama et notes du présentateur

## Diapositive 1 — Une traversée qui continue

**À afficher**

- THE HUMANITY CROSSING
- Défi Getlink Eurotunnel · Nuit de l'Info
- « La traversée continue. »
- Résilience · expérience utilisateur · activités hors ligne

**Visuel suggéré**

Capture réelle du tunnel 3D ou de la carte 2D, avec le titre discret. Éviter les visuels génériques de science-fiction.

**Notes orales — 20 secondes**

> « Bonjour. Nous vous présentons THE HUMANITY CROSSING, notre réponse au défi Getlink Eurotunnel. Le principe est simple : lorsque le réseau devient trop lent ou disparaît, l'utilisateur peut poursuivre une expérience guidée sous la Manche, découvrir le tunnel et accéder à des activités familiales. »

---

## Diapositive 2 — Le besoin du défi

**À afficher**

- Une traversée réelle d'environ 35 minutes.
- Une connexion qui peut être instable.
- Les fonctions essentielles doivent rester accessibles.
- Les changements d'état doivent être compréhensibles.
- La traversée doit aussi proposer une activité familiale.

**Visuel suggéré**

Un schéma simple : site hôte → réseau instable → expérience locale.

**Notes orales — 25 secondes**

> « Le défi ne demande pas seulement de signaler qu'il n'y a plus de réseau. Il demande de continuer à rendre service, de garder une expérience compréhensible et de proposer une activité adaptée aux familles. Nous avons choisi de transformer cette contrainte en voyage interactif. »

---

## Diapositive 3 — Le parcours visiteur

**À afficher**

1. Une invitation immersive.
2. Une carte et une coupe 2D en quatre étapes.
3. Une courte transition vers le tunnel.
4. Une traversée jouable en 3D, avec solution 2D.
5. Des activités familiales.

**Visuel suggéré**

Captures réelles de l'accueil, de la carte étape 1, de la carte étape 4, puis du tunnel. La carte reste visible avant l'ouverture du tunnel.

**Notes orales — 30 secondes**

> « Le visiteur commence par une invitation positive, puis explore la carte : le détroit, l'itinéraire, la coupe sous le fond marin et la descente. Après la dernière étape, une transition d'environ deux secondes ouvre le tunnel. Si la 3D ne peut pas être affichée, une représentation 2D est prévue. »

**À préciser si la question est posée**

- La séquence cartographique comporte quatre étapes.
- Le train atteint le portail après environ quatre secondes de déplacement normal dans la scène.
- La durée de la traversée de démonstration est une simulation raccourcie; ce n'est pas une reproduction de 35 minutes en temps réel.

---

## Diapositive 4 — Une expérience ancrée dans le tunnel

**À afficher**

- Voies, rails et équipements ferroviaires.
- Éclairage industriel et structure du tunnel.
- Progression et repères de trajet.
- Caméra et commandes accessibles.
- Repli 2D si WebGL ou la 3D ne sont pas disponibles.

**Visuel suggéré**

Capture réelle du tunnel et de son HUD. Ajouter des annotations sobres pour identifier les voies, les lumières, la progression et les commandes.

**Notes orales — 25 secondes**

> « La direction artistique s'inspire d'un carnet de traversée et de plans d'ingénierie ferroviaire. Le tunnel est conçu comme une infrastructure de transport, avec des voies et des équipements, plutôt que comme un tunnel futuriste générique. La progression et les commandes font partie de l'expérience. »

---

## Diapositive 5 — Les cinq événements officiels

| Numéro du défi | Événement | Réaction de l'interface |
|---|---|---|
| 1 | Remous sous la Manche | Légère secousse visuelle; message statique si le mouvement réduit est activé |
| 2 | Passage dans le tunnel | Passage au thème sombre |
| 3 | Contrôle britannique | Interface en anglais |
| 4 | Retour côté français | Retour au français |
| 5 | Pause en famille | Ouverture de l'espace d'activités |

**Visuel suggéré**

Une frise avec les cinq disques numérotés tels qu'ils apparaissent dans le HUD. Garder les numéros officiels même lorsque l'ordre géographique de déclenchement est différent.

**Notes orales — 35 secondes**

> « Les cinq réactions demandées sont intégrées : une secousse légère, un thème sombre à l'entrée du tunnel, le passage à l'anglais au contrôle britannique, le retour au français, et enfin une pause en famille. Les numéros restent ceux du défi. Le parcours déclenche les événements selon leur position dans la traversée, donc leur ordre géographique peut différer de l'ordre numérique. »

**Détail important**

Dans le trajet implémenté, les événements officiels se déclenchent géographiquement dans l'ordre **2, 1, 3, 5, 4**. Il ne faut pas présenter cette séquence comme un défaut de numérotation : les repères conservent leurs numéros officiels, tandis que le trajet suit sa géographie.

---

## Diapositive 6 — Une pause en famille, vraiment jouable

**À afficher**

Sept activités bilingues :

- Chasse au trésor avec les balises du tunnel.
- Quiz France–Royaume-Uni.
- Construction du passage.
- Jeu de mémoire.
- Emergency Protocol.
- Train Control.
- Tunnel Survey.

**Visuel suggéré**

Capture réelle du hub famille et d'une activité en cours. Montrer une action, une réponse ou un élément trouvé plutôt qu'une simple liste.

**Notes orales — 30 secondes**

> « La pause familiale ouvre sept activités qui restent disponibles dans l'application locale. La chasse au trésor est reliée aux balises du tunnel; d'autres activités proposent un quiz, de la mémoire, de la construction ou l'exploration de points d'intérêt. L'interface et les contenus sont disponibles en français et en anglais. »

**Précaution**

Les jeux et plusieurs scénarios ont été parcourus dans le navigateur lors de tests antérieurs. Ne pas affirmer que chacune des sept activités a subi un audit exhaustif sur tous les appareils ou dans toutes les langues.

---

## Diapositive 7 — Comment l'application reste disponible hors ligne

**À afficher**

```text
Build de l'application
        │
        ├── Service worker ── installation et gestion du cache
        │       ├── shell / application
        │       ├── scène 3D
        │       ├── modèles 3D
        │       ├── jeux
        │       └── icônes et ressources
        │
        ├── Cache Storage ── ressources web prêtes sur l'appareil
        └── IndexedDB ────── préférences, progression et résultats
```

**Visuel suggéré**

Reprendre ce diagramme sous forme graphique, sans prétendre que le cache est distant ou stocké dans un cloud.

**Notes orales — 45 secondes**

> « Dans la version de production, le service worker prépare les fichiers issus du build. Cache Storage conserve l'application, les fichiers de la scène, les modèles, les jeux et les icônes. Les caches sont versionnés; la version courante et la précédente sont conservées pendant la mise à jour. Pour une navigation, le service worker essaie le réseau avec un délai limité, puis peut servir le shell déjà en cache. Les ressources statiques sont servies en priorité depuis le cache. »
>
> « IndexedDB est utilisé séparément pour conserver localement les préférences, la progression de la traversée et les résultats des jeux. Les modèles et contenus intégrés ne nécessitent pas d'API cloud. »

**Points techniques exacts**

- Le service worker est enregistré en production; le serveur de développement Vite ne valide pas à lui seul le comportement réel du service worker.
- Le manifeste de build répartit les ressources dans les groupes `app`, `scene3d`, `models`, `games` et `icons`.
- L'écran de préparation hors ligne vérifie les ressources présentes dans Cache Storage.
- Une première visite en ligne est nécessaire pour télécharger et préparer les ressources. L'utilisateur doit attendre que les ressources essentielles soient prêtes avant de compter sur le fonctionnement hors ligne.
- La navigation réseau est tentée avec un délai maximum de 3,5 secondes avant recours au shell en cache.
- Le endpoint `/ping.txt` n'est pas mis en cache; il sert à vérifier la connexion réelle.
- La surveillance sonde le réseau toutes les 30 secondes en état sain; en difficulté, les reprises utilisent un délai progressif de 4, 8, 15 puis 30 secondes.
- Une mesure supérieure à 2,5 secondes est classée comme lente; les requêtes de contrôle ont une limite de 5 secondes.
- IndexedDB est locale à cet appareil et à ce navigateur; elle n'est pas une synchronisation entre appareils.

---

## Diapositive 8 — Réseau dégradé, hors ligne et reconnexion

**À afficher**

```text
EN LIGNE
   │ latence élevée ou échec
   ▼
DÉGRADÉ ───── ou ───── HORS LIGNE
   │                          │
   └── expérience locale ─────┘
                 │
          réseau rétabli
                 ▼
          RECONNEXION
                 │ stable
                 ▼
       retour au site hôte
```

**Visuel suggéré**

Une frise d'états, accompagnée de la capture réelle de l'accueil en état dégradé. L'accueil doit inviter à embarquer sans dramatiser la panne.

**Notes orales — 35 secondes**

> « Le système ne se fie pas uniquement à l'indicateur du navigateur. Il sonde un petit endpoint non mis en cache et distingue plusieurs états. Quand la connexion est trop lente ou interrompue, l'expérience locale est disponible. Quand le réseau redevient stable, le module se masque pour laisser la place au site hôte. Si une traversée était en cours, sa progression est sauvegardée et mise en pause avant de rendre la main. »

**Précision d'intégration**

Le module est conçu pour rester monté dans la page hôte : il ne rend rien lorsque l'état est en ligne et affiche sa propre expérience en état dégradé ou hors ligne. Cette règle d'intégration doit encore être validée sur le vrai site hôte.

---

## Diapositive 9 — Ce qui a été vérifié et ce qui reste à faire

**À afficher**

**Vérifié**

- Build de production réussi.
- Simulation Chromium à 3 secondes de latence : état `degraded` et accueil visible.
- Retour à une connexion normale : état en ligne et module masqué.
- Carte en état dégradé : parcours jusqu'au tunnel et chargement du canvas 3D en aperçu local.
- Essai de production antérieur : shell et traversée 3D rendus depuis le cache hors ligne.

**À valider**

- Montage sur le véritable site hôte et vérification de son retour effectif.
- Test sur un réseau mobile ou une limitation réseau réelle.
- Parcours complet de toutes les activités sur plusieurs appareils.
- Parcours de l'expérience avec un lecteur d'écran.
- Ouverture de Journey to 2046 elle-même après rechargement hors ligne.

**Notes orales — 40 secondes**

> « Nous avons compilé le projet et vérifié la bascule avec une latence de trois secondes émulée dans Chromium, puis le retour en ligne. Nous avons aussi parcouru la carte jusqu'au tunnel en état dégradé. Un test antérieur de production a montré que le shell et le tunnel pouvaient être rendus depuis le cache hors ligne. Nous ne prétendons pas que le site Getlink est déjà intégré : le dépôt ne contient pas le site hôte, et cette validation reste à effectuer. »

**Ne pas confondre**

- Une latence émulée dans Chromium n'est pas un test sur un vrai réseau mobile.
- `?offlinePreview` et `?degradedPreview` sont des aides de développement et ne remplacent pas un test du service worker de production.
- La présence d'un service worker ne garantit pas que les ressources sont déjà téléchargées : il faut vérifier l'état de préparation.

---

## Diapositive 10 — Conclusion et démonstration

**À afficher**

- Le visiteur garde un parcours clair.
- La traversée et les activités reposent sur des ressources locales.
- La progression est sauvegardée sur l'appareil.
- L'expérience cède la place au site hôte quand le réseau est stable.

**Phrase de conclusion**

> « Même quand le réseau devient incertain, la traversée reste une expérience. »

**Notes orales — 20 secondes**

> « Notre objectif est de transformer une contrainte technique en continuité d'expérience : le visiteur sait où il va, peut continuer à explorer et peut jouer. La prochaine étape est l'intégration et la validation dans le véritable site hôte. »

---

# Démonstration live — parcours de 45 à 60 secondes

1. Ouvrir la démo préparée en mode développement avec `?offlinePreview` ou `?degradedPreview`; ne pas présenter ces paramètres comme des fonctions destinées aux visiteurs.
2. Montrer l'accueil immersif et cliquer **Découvrir l'itinéraire**.
3. Montrer rapidement les étapes de la carte 2D.
4. À la dernière étape, cliquer **Ouvrir le tunnel 3D**.
5. Montrer la progression, les commandes et un repère d'événement.
6. Ouvrir **Pause en famille**, lancer un jeu et effectuer une action.
7. Montrer le changement FR/EN ou rappeler les thèmes et événements.

**Démonstration de la reconnexion (si le temps le permet)**

- Utiliser un profil de navigateur ou une origine de test, jamais une session contenant une progression à préserver.
- Préparer les ressources en ligne dans une version de production.
- Simuler une latence ou une coupure, montrer l'expérience locale.
- Restaurer le réseau, attendre la confirmation de reconnexion et montrer que le module rend la place au site hôte.

---

# Pitch oral de 60 secondes

> « THE HUMANITY CROSSING répond au défi de résilience Getlink Eurotunnel. Quand la connexion devient trop lente ou disparaît, l'expérience locale prend le relais avec une invitation à embarquer, une carte 2D en quatre étapes puis un tunnel 3D, avec une représentation 2D de secours.
>
> Pendant la traversée, l'interface réagit aux cinq événements du défi : remous, entrée dans le tunnel, contrôle britannique, retour côté français et pause en famille. Les visiteurs peuvent aussi accéder à sept activités bilingues.
>
> Techniquement, un service worker prépare les fichiers de production et les garde dans Cache Storage, organisés par groupes de ressources. IndexedDB conserve localement la progression et les résultats. Un endpoint non mis en cache sert à surveiller l'état réel du réseau.
>
> Nous avons vérifié le build, une simulation Chromium avec trois secondes de latence, le retour à l'état en ligne et le parcours de la carte jusqu'au tunnel. L'intégration au site hôte et les essais sur un réseau réel restent à valider. »

---

# Questions possibles du jury

### « Que se passe-t-il si le visiteur n'a jamais ouvert l'expérience en ligne ? »

Le navigateur ne peut pas utiliser des ressources qu'il n'a jamais téléchargées. Une première visite en ligne est nécessaire. Le projet fournit une vérification de préparation hors ligne en production; il faut attendre que les ressources essentielles soient mises en cache.

### « Où sont stockées les ressources ? »

Les fichiers web générés par le build sont conservés dans **Cache Storage** via le service worker. La progression, les préférences et les résultats sont conservés dans **IndexedDB**. Les données restent dans le navigateur et sur l'appareil.

### « Est-ce que l'application dépend d'une API externe quand elle est hors ligne ? »

Le parcours et les jeux sont conçus autour de contenu local précompilé. Le endpoint de vérification réseau est volontairement non mis en cache pour mesurer la connexion; il ne fournit pas le contenu du jeu.

### « Comment le projet sait-il que la connexion est lente ? »

Il mesure la réponse d'un petit endpoint réseau non mis en cache. Une réponse trop lente est classée comme dégradée; les échecs successifs et les événements navigateur distinguent ensuite les états hors ligne et de reconnexion.

### « La démonstration correspond-elle à une traversée de 35 minutes ? »

Non. Les 35 minutes décrivent la traversée réelle. Le projet propose des modes simulés plus courts pour que les événements soient démontrables; le mode démo déclenche les cinq événements en moins de deux minutes.

### « Le site Getlink utilise-t-il déjà ce module ? »

Pas encore dans ce dépôt. Le projet est conçu pour être monté comme expérience intégrée et invisible lorsque le réseau est stable, mais le site hôte n'est pas présent ici. L'intégration doit être réalisée puis testée sur l'environnement hôte.

### « La solution a-t-elle été testée sur un vrai réseau mobile dégradé ? »

Les vérifications récentes ont utilisé une émulation de latence dans Chromium. Cela permet de tester les états de l'interface, mais ne remplace pas un test sur réseau mobile réel.

---

# Sources et documents de référence

- Défi officiel Getlink Eurotunnel — Nuit de l'Info :  
  https://nuitdelinfo.com/defis/01a212bd-b506-78ad-bfbb-aefd13f4b66c
- Présentation et lancement du projet : [README.md](../README.md)
- Exigences et correspondance avec le code : [requirements-mapping.md](./requirements-mapping.md)
- Résultats et limites des essais : [offline-test-results.md](./offline-test-results.md)
- Sources des faits sur le tunnel et de la timeline : [sources.md](./sources.md)
- Orientation visuelle : [design-direction.md](./design-direction.md)

Les dimensions et informations techniques sur le tunnel doivent être citées depuis les références recensées dans `docs/sources.md`. Les scénarios futurs de Journey to 2046 sont des visions originales, pas des prédictions garanties.

