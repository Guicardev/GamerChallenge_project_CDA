# Dictionnaire de Donnees Necessaire au projet :
---
Base de donnees relationnelle PostgreSQL :

Format du Dictionnaire : 
- `Nom du champ` : type de donnees , description de la donnee , contrainte/attribut.

## Entités/ Tables` : 
-  `role` :
    - `id` :Numerique , identifiant unique, INTEGER PRIMARY KEY
    - `name`:Texte , Nom du roles, VARCHAR(10) NOT NULL


-  `Users`:
    - `id` :Numerique , identifiant unique, INTEGER PRIMARY KEY
    - `pseudo` :Texte , Nom de l'utilisateur,  VARCHAR(30) NOT NULL UNIQUE
    - `mail` : mail , email unique de l'utilisateur ,VARCHAR(50) NOT NULL UNIQUE 
    - `password`: texte , version hashée des mdp , TEXT NOT NULL UNIQUE
    - `avatar` : texte , lien vers une image de typ avatar , TEXT
    - `biography` :texte , courte description personnelle ,TEXT
    - `profil_public` boolean , active ou non les information public de l'utilisateur , BOOLEAN
    - `id_role`: numerique , reference au roles attibuer a l'utilisateur , INTEGER NOT NULL REFERENCES `role(id)`


- `Status`
    - `id`: Numerique, identifiant unique,INTEGER PRIMARY KEY,
    - `name`: texte, nom identifiant du status d'un challenge, VARCHAR(20) NOT NULL,
    - `color`: hexa, identifiant couleur du status VARCHAR(7) NOT NULL,


- `Games`
    - `id` : Numerique , identifiant unique, INTEGER PRIMARY KEY,
    - `name` : texte , identifiant du jeu , VARCHAR(100) NOT NULL,
    - `description` : texte, courte description du jeu en question, TEXT NOT NULL,
    - `release_year`:date, annee de sortie du titre, INTEGER NOT NULL

- `categories`
    - `id`: Numerique , identifiant unique,NT PRIMARY KEY,
    - `name`: text , nom/tag liee à un jeu VARCHAR(50) NOT NULL,


- `plateform`
   `id` : Numerique, identifiant unique, INT PRIMARY KEY,
   `name`: text, nom de la platforme , VARCHAR(50) NOT NULL,


- `Challenge`
    - `id` Numerique , identifiant unique, INT PRIMARY KEY,
    - `name`: texte , nom du challenge, VARCHAR(100) NOT NULL,
    - `description`:texte , presentation courte du contexte du challenges, TEXT NOT NULL,
    - `challenge_rule`:texte, regles etabli pour ce challenge, TEXT NOT NULL,
    - `date_open`: date, date de debut du challenge, DATETIME NOT NULL (plus 7jour a la date de creation de l'entree),
    - `date_finish`:date , date d'expiration  DATETIME NOT NULL,
    - `id_status`: numerique , reference au statut du challenge ,INTEGER NOT NULL REFERENCES `status(id)`
    - `id_games`: numerique , reference au statut du challenge ,INTEGER NOT NULL REFERENCES `games(id)`
    - `id_author`: numerique, reference a l'auteur du challenge ,INTEGER NOT NULL REFERENCES `user(id)` 


- `participation`
    - `id` Numerique , identifiant unique,INTEGER PRIMARY KEY
    - `time` numerique , TIME NOT NULL
    - `video` texte , lien vers la video de preuve d'execution  TEXT NOT NULL
    - `id_challenge` numerique , reference du challenge concerné , INTEGER NOT NULL REFERENCES `challenge(id)`
    - `id_user` numerique , reference au participant ,INTEGER NOT NULL REFERENCES `user(id)`

- `contain`
   `id_games` Numerique , identifiant unique,INTEGER PRIMARY KEY
   `id_categories` Numerique , identifiant unique,INTEGER PRIMARY KEY
   PRIMARY KEY(id_games, id_categories),
   FOREIGN KEY(id_games) REFERENCES Games(id_games),
   FOREIGN KEY(id_categories) REFERENCES categories(id_categories)


- `Supporte(
   `id_games` INT,
   `id_platform` INT,
   PRIMARY KEY(id_games, id_platform),
   FOREIGN KEY(id_games) REFERENCES Games(id_games),
   FOREIGN KEY(id_platform) REFERENCES plateform(id_platform)
);

- `Liker(
   id_user INT,
   id_challenge INT,
   PRIMARY KEY(id_user, id_challenge),
   FOREIGN KEY(id_user) REFERENCES Users(id_user),
   FOREIGN KEY(id_challenge) REFERENCES Challenge(id_challenge)
);

- `Vote(
   `id_user` INT,
   `id_participation` INT,
   PRIMARY KEY(id_user, id_participation),
   FOREIGN KEY(id_user) REFERENCES Users(id_user),
   FOREIGN KEY(id_participation) REFERENCES Participation(id_participation)
);
