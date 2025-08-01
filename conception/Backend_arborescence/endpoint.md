# Endpoints API :

## Endpoints User:

| VERBE  | ROUTE        | ACTION                          | DONNEES                                          |
| ------ | ------------ | ------------------------------- | ------------------------------------------------ |
| GET    | /leaderboard | Recuperer les infos user        | {username, avatar , (compteur de participation)} |
| GET    | /profil/:id  | recuperer mes infos             | {infos de l'utilisateur de larequete }           |
| PATCH  | /profil/:id  | Mise a jour du profil           | toute données user a modifier                    |
| POST   | /register    | enregistrement de l'utilisateur | {username, mdp , mail,bio , public? , }          |
| DELETE | /profil/:id  | Suppression d'un user           | {204 operation effectue}                         |

## Endpoints Challenges:

| VERBE  | ROUTE          | ACTION                             | DONNEES                             |
| ------ | -------------- | ---------------------------------- | ----------------------------------- |
| GET    | /challenge     | Recuperer les infos des challenges | {name, descrition, challenge_rule, date_open, date_finish} |
| POST   | /challenge     | création d'un challenge            | {name, descrition, challenge_rule, date_open, date_finish} |
| PATCH  | /challenge/:id | Modification du challenge          | {name, descrition, challenge_rule, date_open, date_finish} |
| DELETE | /challenge/:id | Suppressionn d'un challenge        | {204 operation effectue}            |

## Endpoints Participation:

| VERBE  | ROUTE                            | ACTION                                          | DONNEES                                 |
| ------ | -------------------------------- | ----------------------------------------------- | --------------------------------------- |
| GET    | /challenge/participation         | recuperer les participation globale             | {user(author), challenge, video, time } |
| GET    | /challenge/:id/participation     | recuperer les participâtion d'un seul challenge | {user(author), video, time }            |
| GET    | /challenge/:id/participation/:id | Afficher Une seule participation | {time , video , auteur , vote? }|
| POST   | /challenge/:id/submit            | Soumettre une participation a un challenge      | {time , video , challenge , user}       |
| DELETE | /challenge/:id/participation/:id | supprimer une participation a un challenge      | { 204 operation effectué }              |

## Endpoints Games :

| VERBE | ROUTE      | ACTION                       | DONNEES                                                               |
| ----- | ---------- | ---------------------------- | --------------------------------------------------------------------- |
| GET   | /games     | Recuperer tout les jeux      | {toute les donnes relative aux jeux + les categories/tags + platform} |
| GET   | /games/:id | Recuperer les infos d'un jeu | {infos du jeu + tags + platforme + challenge specifique a ce jeu }       |
| PATCH | /games/:id | Mise a jours des infos d'un jeux | {infos relativer a un jeu + tags + platform} |
| DELETE | /games/:id | Suppression d'un jeu | {204 operation effectuée} |

