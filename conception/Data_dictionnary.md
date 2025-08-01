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
    - `id_role`: numerique , reference au INTEGER NOT NULL REFERENCES `role(id)`


- `Status`
    - `id`: Numerique , identifiant unique,INTEGER PRIMARY KEY,
    - `name`: VARCHAR(20) NOT NULL,
    - `color`: VARCHAR(7) NOT NULL,


- `Games`
    - `id` :Numerique , identifiant unique, INTEGER PRIMARY KEY,
    - `name` : VARCHAR(100) NOT NULL,
    - `description` : TEXT NOT NULL,
    - `release_year` : INTEGER NOT NULL,


- `categories`
    - `id` INumerique , identifiant unique,NT PRIMARY KEY,
    - `name` VARCHAR(50) NOT NULL,


- `plateform`
   `id` :Numerique , identifiant unique, INT PRIMARY KEY,
   `name`:  VARCHAR(50) NOT NULL,


- `Challenge`
    - `id` INumerique , identifiant unique,NT PRIMARY KEY,
    - `name`:VARCHAR(100) NOT NULL,
    - `description`: TEXT NOT NULL,
    - `rules_games`: TEXT NOT NULL,
    - `date_open`: DATETIME NOT NULL,
    - `date_finish`: DATETIME NOT NULL,
    - `id_status`: INTEGER NOT NULL REFERENCES `status(id)`
    - `id_games`: INTEGER NOT NULL REFERENCES `games(id)`
    - `id_author`: INTEGER NOT NULL REFERENCES `user(id)` 


- `participation`
    - `id` INumerique , identifiant unique,NTEGER PRIMARY KEY
    - `time` TIME NOT NULL
    - `video` TEXT NOT NULL
    - `id_challenge` INTEGER NOT NULL REFERENCES `challenge(id)`
    - `id_user` INTEGER NOT NULL REFERENCES `user(id)`

- `contain`
   `id_games` INT,
   `id_categories` INT,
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
