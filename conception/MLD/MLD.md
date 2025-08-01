role = (id_role INT, name_role TEXT);

Users = (id_user INT, pseudo TEXT, mail TEXT, mot_de_passe TEXT, Avatar VARCHAR(50), biography TEXT, profil_public BOLEAN, #id_role);

Status = (id_status INT, name TEXT, color VARCHAR(50));

Games = (id_games INT, name TEXT, description TEXT, release_date TIMESTAMP);

categories = (id_categories INT, name TEXT);

plateform = (id_platform INT, name TEXT);

Challenge = (id_challenge INT, name TEXT, description TEXT, rules_games TEXT, name_autor TEXT,
date_create TIMESTAMP, date_open TIMESTAMP, date_finish TIMESTAMP, #id_status, #id_games);

Participation = (id_participation INT, date_inscription TIMESTAMP, temps_realise TIME, vidéo STRING, #id_challenge, #id_user);

Créer = (#id_user, #id_challenge);

Contient = (#id_games, #id_categories);

Supporte = (#id_games, #id_platform);

Liker = (#id_user, #id_challenge);

Vote = (#id_user, #id_participation);
