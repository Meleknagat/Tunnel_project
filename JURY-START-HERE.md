# 🚨 JURY — COMMENCER ICI

## THE HUMANITY CROSSING · Défi Getlink Eurotunnel

> **IMPORTANT — POUR TESTER LE MODE HORS LIGNE : ouvrez d'abord le lien Vercel avec Internet, laissez les ressources se charger, puis coupez Internet sur le même appareil et dans le même navigateur. Rechargez la page : l'expérience doit continuer depuis les ressources mises en cache.**

---

## 🎬 Démonstration en ligne

### Démo Vercel

**Ouvrir le projet : [COLLER ICI LE LIEN PUBLIC VERCEL]**

**Ne communiquez pas ce document avant d'avoir remplacé ce texte par l'URL Vercel réelle et testé ce lien en production.**

### Comment effectuer le test hors ligne

1. Connectez l'appareil à Internet.
2. Ouvrez le lien Vercel ci-dessus dans le navigateur qui servira à la démonstration.
3. Attendez la fin du chargement initial et laissez le navigateur ouvert le temps que le service worker mette les ressources en cache. Si un indicateur de préparation hors ligne est affiché, attendez qu'il confirme que les ressources essentielles sont prêtes.
4. **Sans fermer l'onglet ni changer de navigateur**, désactivez le Wi-Fi ou activez le mode avion.
5. Rechargez la page. Le service worker doit fournir la version locale en cache; le parcours doit s'ouvrir et rester utilisable.
6. Vérifiez la carte, le tunnel et au moins un jeu familial.
7. Rétablissez Internet : après détection d'une connexion stable, l'expérience locale doit se retirer pour laisser la place au site hôte.

> **À retenir :** une première ouverture hors ligne ne peut pas télécharger les fichiers manquants. Il faut d'abord visiter la démo en ligne et laisser la préparation du cache se terminer. Utilisez toujours le même appareil, le même navigateur et la même URL pour l'ouverture en ligne et le test hors ligne.

### Si la démo Vercel ne fonctionne pas comme prévu

Ne présentez pas un onglet vide ou un test local comme une démo publique prête. Vérifiez d'abord le build de production, le service worker, les ressources en cache et l'intégration du module au site hôte. Le serveur de développement et les adresses `localhost` / `127.0.0.1` ne sont pas des liens de démonstration accessibles au jury.

---

## 💻 Code source et lancement local

**GitHub : [https://github.com/Meleknagat/Tunnel_project](https://github.com/Meleknagat/Tunnel_project)**

Le dépôt contient les instructions de lancement dans son fichier `README.md`. Pour lancer une version de production localement :

```powershell
git clone https://github.com/Meleknagat/Tunnel_project.git
cd Tunnel_project
npm install
npm run build
npm run preview
```

Ouvrir ensuite l'adresse locale annoncée par Vite, généralement `http://localhost:4173`.

> **Pour un vrai test du cache hors ligne, utilisez le build de production (`npm run build` puis `npm run preview`).** `npm run dev` sert au développement et ne valide pas le service worker de production. Une adresse locale fonctionne uniquement sur l'ordinateur qui exécute le serveur.

---

## ▶️ Présentation vidéo

**Voir la vidéo : [COLLER ICI LE LIEN PUBLIC DE LA VIDÉO]**

Vérifiez que le lien vidéo est accessible sans compte ou autorisation spéciale. Si la vidéo n'est pas encore publiée, remplacez ce texte avant d'envoyer le document au jury.

**Diaporama, narration et détails techniques :** [Dossier de présentation au jury](docs/presentation-jury.md)

---

# Ce que vous allez découvrir

THE HUMANITY CROSSING est une expérience interactive inspirée de la traversée Eurotunnel. Elle répond au thème du défi — **résilience et expérience utilisateur** — en permettant au visiteur de poursuivre le parcours lorsque la connexion devient lente ou indisponible.

Le parcours propose :

- une invitation à embarquer, sans message d'accueil alarmiste;
- une carte et une coupe 2D en quatre étapes;
- un passage d'environ deux secondes vers le tunnel;
- un tunnel 3D avec progression, repères et commandes;
- une solution 2D si la 3D n'est pas disponible;
- sept activités familiales bilingues;
- une progression et des résultats conservés localement.

## Les cinq événements du défi

| Numéro | Événement | Réaction |
|---|---|---|
| 1 | Remous sous la Manche | Légère secousse; mouvement réduit si l'accessibilité le demande |
| 2 | Passage dans le tunnel | Passage au thème sombre |
| 3 | Contrôle britannique | Interface en anglais |
| 4 | Retour côté français | Retour au français |
| 5 | Pause en famille | Activités hors connexion |

Les repères gardent les numéros officiels du défi. Le trajet déclenche les événements selon leur position géographique, donc leur ordre d'apparition peut différer de l'ordre numérique.

## Activités familiales

1. Chasse au trésor dans le tunnel.
2. Quiz France–Royaume-Uni.
3. Construction du passage.
4. Jeu de mémoire.
5. Emergency Protocol.
6. Train Control.
7. Tunnel Survey.

---

# Comment fonctionne le mode hors ligne ?

1. **Service worker** : enregistré dans la version de production; il intercepte les navigations et les requêtes locales.
2. **Cache Storage** : conserve les ressources compilées — application, scène 3D, modèles, jeux et icônes — dans des caches versionnés.
3. **Navigation** : le service worker tente le réseau avec un délai limité, puis sert le shell déjà en cache si le réseau ne répond pas.
4. **Détection réseau** : un petit endpoint non mis en cache permet de mesurer la connexion. Le système distingue les états en ligne, dégradé, hors ligne et reconnexion.
5. **IndexedDB** : stocke localement les préférences, la progression de la traversée et les résultats des jeux.
6. **Ressources locales** : le contenu du parcours et les modèles 3D sont inclus au build; le jeu ne dépend pas d'une API cloud pour fonctionner hors ligne.

Les ressources 3D et les fichiers de jeu doivent être téléchargés avant la coupure. La préparation initiale se fait donc en ligne.

---

# Informations honnêtes sur les validations

Les tests consignés dans le dépôt comprennent :

- build de production réussi;
- latence de 3 secondes émulée dans Chromium, avec bascule vers l'état dégradé;
- retour à une connexion normale, puis retrait de l'interface locale;
- parcours de la carte jusqu'au tunnel et chargement du canvas 3D en aperçu local;
- essai de production antérieur où le shell et le tunnel ont été chargés depuis le cache hors ligne.

**Limites à ne pas cacher :**

- l'intégration au site hôte réel doit encore être validée sur son URL publique;
- l'essai de latence émulée n'est pas un test sur un réseau mobile réel;
- l'accessibilité avec lecteur d'écran n'a pas fait l'objet d'un audit complet;
- l'ouverture hors ligne de la fonctionnalité bonus Journey to 2046 reste à vérifier.

Consultez les [résultats détaillés des tests](docs/offline-test-results.md) et la [correspondance avec les exigences du défi](docs/requirements-mapping.md).

---

## Message prêt à envoyer au jury

> Bonjour,  
> Voici les éléments de notre projet **THE HUMANITY CROSSING**, réalisé pour le défi Getlink Eurotunnel — « Mission sous la Manche » :
>
> - **Démo Vercel :** [COLLER LE LIEN VERCEL]
> - **Code source GitHub :** https://github.com/Meleknagat/Tunnel_project
> - **Vidéo de présentation :** [COLLER LE LIEN VIDÉO]
> - **Dossier de présentation :** [présentation et détails](docs/presentation-jury.md)
>
> Pour tester le mode hors ligne, ouvrez d'abord la démo Vercel avec Internet, attendez que le chargement et la préparation des ressources se terminent, puis désactivez Internet sur le même appareil et dans le même navigateur. Rechargez ensuite la page pour découvrir le parcours local et les activités.
>
> Bonne découverte de la traversée !

