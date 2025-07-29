# CONTRAINTE TECHNIQUE DEMANDEE

- **Technologies** : choix libres mais justifiés.

- **Sécurité :** authentification sécurisée, protection contre les failles courantes (XSS, injections SQL, etc.).

- **Déploiement :** rédaction a minima d'une procédure de déploiement (CI/CD en bonus).

- **Responsive :** application développée en mobile first et responsive.

- **Accessibilité :** respect des normes d'accessibilité web [WCAG](https://www.w3.org/Translations/WCAG20-fr/).

- **RGPD et mentions légales :** mise en place des mentions légales liées au règlement général sur la protection des données (RGPD).

- **Versionning :** utilisation de Git et GitHub.

- **API** : consommer au moins une API (qu’elle soit interne ou externe). Un seul appel peut être suffisant, l’API ne doit pas forcément être utilisée pour tout le projet.

- **SEO** : appliquer les bonnes pratiques visant à maximiser le référencement du projet.

- **Tests** : plan de tests couvrant les fonctionnalités principales du projet.

- **Conteneurisation (Docker)** : pour l'environnement de développement voire pour le déploiement

- **Démarche d'éco-conception** (optimisation des images, minification des fichiers, etc.).

## POINT COMPREHENSION GAMERCHALLENGE :

- Une plateforme (web ou app) dans le thème jeux vidéos type communautaires afin de proposer des défis et les réalisés par les utilisateurs

  - Disponible / utilisations sur mobile, web, tablettes etc... (Responsive)

  - Exemple, faire 100% de Elden Ring à l'arc sans équipement ou faire 100% des succés du tel jeux

- Public visé, les Gamers, tout public liés aux jeux vidéo (passionnés), multiplateforme (pc, console etc..) peu importe le niveau du joueurs-euse

  # FONCTIONNALITE / STRUCTURE

- Page d'accueil, présentation rapide (introduction) du GamerChallenge dans une mini rubrique, une partie derniers défis réalisé par la commu et populaire, un footer contact - mentionslégales (condition d'utilisation etc..) - copyright ,
  Barre de navigation fixe ou mobile etc..

- inscription et login (gestions d'utilisation) > rôles : visiteur - membre - admin - modérateur

  - login vérication en deux étapes (verif mail etc..)

- 1 Page Tableau des leaders

  - Partie compétitif avec points top 1 etc...
  - affichage > pseudo, contenu, description etc..

- 1 page profil utilisateurs, gestion de profil (image, pseudo, mdp, activation authentificator), voir version twitch > menu déroulant etc... > Dashboard utilisateur (évolution possible)

- 1 Page Challenge :

  - détail challenge (description - regles - vidéo participation) > information obligatoire par la création (BDD vérouillage)
  - création - suppresion (uniquement cest propre challenge) - modification (uniquement cest propre challenge)
  - systéme de like-dislike (vote)
  - poster les vidéos de validation de challenge (API youtube ou autres)
  - NE PAS OUBLIER BOUTON FILTER > plateforme, catégories, barre de recherche par nom par exemple Wor ou World ça te liste tout se qui débute par ceci
  - Laisser la possibilité à un utilisateur de like une catégorie ou un challenge/jeux pour faire un fil de suivie (follow)

- 1 pages contact / a propos
  - Accès twitter / insta etc..
  - mail de contact support

# TECHNO

Securité check maj TOP 10 > https://owasp.org/www-project-top-ten/

## FRONTEND

- Vite : simplification d'actualisation front
- React - TypeScript : SPA plus fluide pour notre app
- SCSS / CSS / frontPolice, favicon
- Docker : avoir le même environnement pour tous
- Utiliser HTTPS partout (pas de contenu mixte). : Securiser le front

## BACKEND

- Docker : avoir le même environnement pour tous
- Node.js + Express.js : environnement javascript mise en place serveur simplifier et securiser
- JWT token
- Argon2 : hachage des mots de passe plus securisé
- Sanitize-Html : securité contre la faille XSS
- rate limiting / CAPTCHA pour les login : limité le nombre de connection améalioration de la sécurité des comptes
- Activer l'authentification a deux facteurs (2FA) : sécurisé les comptes d'avantage
- Utilisation de cookies sécurises (HttpOnly, Secure, SameSite).
- imposer des mots de passe forts.

## BASE DE DONNEE

Base de données relationnel :

- ORM > Sequelize : Requête préparé automatique via ORM sécurité accrues contre les injections SQL
- PostgreSQL :
- Sauvegardes régulières et archivées (gzip et chiffrer l'archive).

## DEPLOIEMENT

- Utiliser HTTPS avec certificat valide (et surveiller le renouvellement du certificat ( certbot renew --dry-run ) ).
- Maintenir les dépendances a jour.
- Limiter les accès SSH (cle, pas mot de passe, et changement du port, le port 22 est le port par défaut, interdire la connexion avec le user root).
- Configurer un firewall (et ne laisse ouvert que les ports nécessaires : 80, 443, le port ssh, si email sortant le port 25, si email entrant 587 (lire de la doc pour les emails)).
- Désactiver les services inutiles.
- Ne pas exposer .env, .git, etc. ( .htaccess )
- Scan de vulnérabilités automatique (Snyk, ZAP, ( https://portswigger.net/burp/communitydownload ))

## Tests et audit, après déploiement

- Effectuer des pentests ou audits réguliers.
- Utiliser des outils automatiques (ZAP, Burp, Nikto, SonarQube...).
- Tester les entrées utilisateurs (fuzzing, dirbuster).
- Former les développeurs a la sécurité (DevSecOps) et les autres aussi.

## Securité 

- Vérification des informations entrées pour les challenges, vidéos
- vérification de connexion sécurisé 
- Droit d'accès de chaque rôles 

### Todo list :

✅ TO-DO LIST Sprint 0

Tâche Description Responsable (à définir)

- [x] 📋 Créer un repo GitHub (mono-repo ou deux repos séparés front/back)

- [x] Créer le Github Project Dev

- [] 📌 Définir les rôles de l'équipe PO, équipe Front / équipe Back

- [x] 🧱 Choix de la stack technique Front (React/Next), Back (Node/Express), BDD, outils, etc. Tous

- [x] 🧭 Organisation des outils Trello/Notion/Jira + Discord + GitHub Projects Scrum Master

- [] 🗂️ Structure de base du projet Arborescence des dossiers front & back + README initiaux Devs

- [] 🧪 Environnement local Docker ou simple npm run dev pour lancer le projet Dev

- [] 🧠 Backlog MVP Rédiger 5 à 10 user stories pour le premier sprint PO

- [] 🔐 Charte de projet Petites règles internes : conventions Git, branches, commit msg Tous

- [] ⚖️ Mentions légales (brouillon) Page RGPD, conditions d’utilisation à ajouter plus tard
