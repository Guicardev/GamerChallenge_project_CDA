BEGIN;

-- Roles
INSERT INTO "role" ("name_role") VALUES
('Admin'),
('Moderator'),
('User');

-- Users (1 admin, 4 modérateurs, 7 utilisateurs)
INSERT INTO "users" ("pseudo", "mail", "password", "avatar", "biography", "profil_public", "id_role") VALUES
('AdminUser', 'admin@example.com', 'AdminPass123', 'https://i.pravatar.cc/150?img=10', 'Administrateur principal', true, 1),
('Mod1', 'mod1@example.com', 'ModPass123', 'https://i.pravatar.cc/150?img=11', 'Modérateur', true, 2),
('Mod2', 'mod2@example.com', 'ModPass124', 'https://i.pravatar.cc/150?img=12', 'Modérateur', true, 2),
('Mod3', 'mod3@example.com', 'ModPass125', 'https://i.pravatar.cc/150?img=13', 'Modérateur', true, 2),
('Mod4', 'mod4@example.com', 'ModPass126', 'https://i.pravatar.cc/150?img=14', 'Modérateur', true, 2),
('User1', 'user1@example.com', 'UserPass123', 'https://i.pravatar.cc/150?img=15', 'Gamer passionné', true, 3),
('User2', 'user2@example.com', 'UserPass124', 'https://i.pravatar.cc/150?img=16', 'Speedrunner', true, 3),
('User3', 'user3@example.com', 'UserPass125', NULL, 'Challenge lover', true, 3),
('User4', 'user4@example.com', 'UserPass126', NULL, 'Casual player', true, 3),
('User5', 'user5@example.com', 'UserPass127', NULL, 'Hardcore gamer', true, 3),
('User6', 'user6@example.com', 'UserPass128', NULL, 'Streamer', true, 3),
('User7', 'user7@example.com', 'UserPass129', NULL, 'Competitive gamer', true, 3);

-- Status
INSERT INTO status (name_status, color) VALUES
-- Partie de status des challenges
('Ouvert','#089c1b'),
('Terminé','#ff0000'),
('En cours','#ffa500'),
-- Partie de status de requête de suppression du challenge
('Supprimé','#FF0000'), -- uniquement par les Admin ou modérateurs
('Demande de suppression', '#FFA500'), -- par l'auteur du challenge
('Demande rejetée', '#FFD700'); -- signalement une fois la demande rejetée 

-- Games
INSERT INTO "games" ("name", "description", "release_date", "background_image") VALUES
('World of Warcraft', 'MMORPG légendaire', '2004-11-23', 'https://example.com/images/wow.jpg'),
('Elden Ring', 'Action RPG épique', '2022-02-25', 'https://example.com/images/eldenring.jpg'),
('Street Fighter 6', 'Jeu de combat ultime', '2023-06-02', 'https://example.com/images/sf6.jpg'),
('Last Epoch', 'Action RPG avec voyages temporels', '2019-04-30', 'https://example.com/images/lastepoch.jpg'),
('Guild Wars 2', 'MMORPG en arène', '2012-08-28', 'https://example.com/images/gw2.jpg'),
('Helldivers 2', 'Shooter coopératif intense', '2025-05-15', 'https://example.com/images/helldivers2.jpg'),
('The Witcher 3', 'RPG narratif incroyable', '2015-05-18', 'https://example.com/images/witcher3.jpg'),
('Darksouls 3', 'Action RPG difficile', '2016-03-24', 'https://example.com/images/ds3.jpg'),
('Killing Floor 3', 'Shooter coopératif sanglant', '2025-03-12', 'https://example.com/images/kf3.jpg'),
('The Elder Scrolls V: Skyrim', 'RPG épique dans un monde ouvert', '2011-11-11', 'https://example.com/images/skyrim.jpg');

-- Categories
INSERT INTO "categories" ("name") VALUES
('Action'),
('Adventure'),
('RPG'),
('MMORPG'),
('Shooter'),
('Fighting');

-- Platforms
INSERT INTO "platform" ("name") VALUES
('PC'),
('PlayStation 5'),
('Xbox Series X'),
('Nintendo Switch');

-- Challenges
INSERT INTO "challenge" ("name", "description", "rules_games", "date_open", "date_finish", "id_status", "id_games", "id_user") VALUES
('WoW Mythic Key Master', 'Faire une clé mythique plus de niveau 20+ sans mourir en 2 chest sur 8 donjons', 'Pas mourir sur tous les donjons', '2025-08-20 10:00:00', '2025-09-05 23:59:59', 1, 1, 1),
('Elden Ring Naked Run', 'Faire une run sans équipement et juste un Arc', 'Pas utiliser d’armes supplémentaires', '2025-08-21 10:00:00', '2025-09-06 23:59:59', 1, 2, 1),
('Street Fighter 6 20 Wins', 'Réussir une série de victoire de 20 combats sans défaites avec le même personnage', 'Pas changer de personnage', '2025-08-22 10:00:00', '2025-09-07 23:59:59', 1, 3, 1),
('Last Epoch Hardcore Max', 'Faire une run d’un nouveau personnage en mode hardcore jusqu’au niveau maximum et battre le dernier boss', 'Pas mourir', '2025-08-23 10:00:00', '2025-09-08 23:59:59', 1, 4, 1),
('GW2 Arena Survivor', 'Survivre en arène pendant 10 minutes sans mourir', 'Aucune mort permise', '2025-08-24 10:00:00', '2025-09-09 23:59:59', 1, 5, 1),
('Helldivers 2 Epic Mission', 'Au niveau de difficulté maximum pendant une mission épique ne pas mourir', 'Protéger la démocratie', '2025-08-25 10:00:00', '2025-09-10 23:59:59', 1, 6, 1),
('Witcher 3 Max Difficulty Run', 'Faire une run au niveau de difficulté maximum sans mourir en tuant tous le monde', 'Pas mourir', '2025-08-26 10:00:00', '2025-09-11 23:59:59', 1, 7, 1),
('Darksouls 3 No Death', 'Survivre à une run sans mourir au niveau difficile et en moins de 5 heures', 'Pas mourir et finir en <5h', '2025-08-27 10:00:00', '2025-09-12 23:59:59', 1, 8, 1),
('Killing Floor 3 Max Survival', 'Ne pas mourir pendant 5 parties différentes en difficulté maximum', 'Pas mourir sur 5 parties', '2025-08-28 10:00:00', '2025-09-13 23:59:59', 1, 9, 1),
('Skyrim Dragon Challenge', 'Tuer les dragons sans armes en difficulté maximum', 'Pas utiliser d’armes', '2025-08-29 10:00:00', '2025-09-14 23:59:59', 1, 10, 1);

-- Participation (exemple de quelques participations aléatoires)
INSERT INTO "participation" ("temps_realise", "video", "score", "status_participation", "id_challenge", "id_user") VALUES
('02:30:00', 'https://youtu.be/wow_run1', 8500, 'completed', 1, 6),
('03:15:00', 'https://youtu.be/elden1', 9200, 'completed', 2, 7),
('01:40:00', 'https://youtu.be/sf6_1', 9800, 'completed', 3, 4),
('05:00:00', 'https://youtu.be/le1', 7000, 'completed', 4, 5),
('00:10:00', 'https://youtu.be/gw2a1', 5000, 'completed', 5, 3);

-- Support (jeux × plateformes)
INSERT INTO "support" ("id_games", "id_platform") VALUES
(1,1),(1,2),(1,3),
(2,1),(2,2),(2,3),
(3,1),(3,2),
(4,1),
(5,1),(5,2),
(6,1),(6,2),
(7,1),(7,2),(7,3),
(8,1),(8,2),
(9,1),(9,2),
(10,1),(10,2),(10,3);

-- Contains (jeux × categories)
INSERT INTO "contains" ("id_games", "id_categories") VALUES
(1,4),(1,2),
(2,3),
(3,6),
(4,3),
(5,4),
(6,5),
(7,3),
(8,3),
(9,5),
(10,3);

-- Votes (quelques votes d’exemple)
INSERT INTO "vote" ("id_user", "id_participation") VALUES
(1,1),(2,1),(3,2),(4,3),(5,4);

-- Liker (quelques likes)
INSERT INTO "liker" ("id_user", "id_challenge") VALUES
(1,1),(2,1),(3,2),(4,3),(5,4),(6,5);

COMMIT;
