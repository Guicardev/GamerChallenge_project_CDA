role = (id_role INT, name_role VARCHAR(30));

Users = (id_user INT, pseudo VARCHAR(30), mail VARCHAR(50), mot_de_passe VARCHAR(50), Avatar VARCHAR(50), biography VARCHAR(50), profil_public VARCHAR(50), #id_role);

Status = (id_status INT, name VARCHAR(50), color VARCHAR(50));

Games = (id_games INT, name VARCHAR(100), description VARCHAR(500), release_date DATE);

categories = (id_categories INT, name VARCHAR(50), description VARCHAR(500));

plateform = (id_platform INT, name VARCHAR(50));

Participation = (id_participation INT, date_inscription DATETIME, temps_realise TIME, vidéo STRING, score INT);

Challenge = (id_challenge INT, name VARCHAR(100), description VARCHAR(500), rules_games VARCHAR(50), name_autor VARCHAR(50), date_create DATETIME, date_open DATETIME, date_finish DATETIME, ranking INT, #id_status, #id_games);

Créer = (#id_user, #id_challenge);

Contient = (#id_games, #id_categories);

Supporte = (#id_games, #id_platform);

Soumettre = (#id_user, #id_participation);

Provient = (#id_challenge, #id_participation);
