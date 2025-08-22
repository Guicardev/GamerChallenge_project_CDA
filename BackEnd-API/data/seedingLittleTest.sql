BEGIN;

-- Roles
INSERT INTO "role" ("name_role") VALUES
('Admin'),
('User'),
('Moderator');

-- Users
INSERT INTO "users" ("pseudo", "mail", "password", "avatar", "biography", "profil_public", "id_role") VALUES
('Alice', 'alice@example.com', 'password123', 'https://i.pravatar.cc/150?img=1', 'Gamer passionnée', true, 2),
('Bob', 'bob@example.com', 'securePass1', 'https://i.pravatar.cc/150?img=2', 'Speedrunner', false, 2),
('Charlie', 'charlie@example.com', 'charliePass!', NULL, 'Challenge creator', true, 1);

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
('Super Adventure', 'Un jeu d’aventure incroyable', '2023-01-15', 'https://example.com/images/game1.jpg'),
('Speed Run X', 'Course contre la montre extrême', '2022-09-20', 'https://example.com/images/game2.png');

-- Categories
INSERT INTO "categories" ("name") VALUES
('Action'),
('Adventure'),
('Puzzle');

-- Platforms
INSERT INTO "platform" ("name") VALUES
('PC'),
('PlayStation 5'),
('Nintendo Switch');

-- Challenges
INSERT INTO "challenge" ("name", "description", "rules_games", "date_open", "date_finish", "id_status", "id_games", "id_user") VALUES
('Super Adventure Challenge', 'Terminer le jeu en moins de 2h', 'Pas de glitchs', '2025-08-20 10:00:00', '2025-08-27 23:59:59', 1, 1, 3),
('Speed Run X Marathon', 'Atteindre le score maximum', 'Utiliser uniquement les routes officielles', '2025-08-21 09:00:00', '2025-08-28 23:59:59', 3, 2, 3);

-- Participation
INSERT INTO "participation" ("temps_realise", "video", "score", "status_participation", "id_challenge", "id_user") VALUES
('01:45:00', 'https://youtu.be/video1', 9500, 'completed', 1, 1),
('01:50:30', 'https://youtu.be/video2', 9200, 'completed', 1, 2),
('00:25:10', 'https://youtu.be/video3', 15000, 'in_progress', 2, 1);

-- Support
INSERT INTO "support" ("id_games", "id_platform") VALUES
(1, 1),
(1, 3),
(2, 1),
(2, 2);

-- Contains (categories)
INSERT INTO "contains" ("id_games", "id_categories") VALUES
(1, 2),
(1, 1),
(2, 1);

-- Votes
INSERT INTO "vote" ("id_user", "id_participation") VALUES
(1, 2),
(2, 1);

-- Liker
INSERT INTO "liker" ("id_user", "id_challenge") VALUES
(1, 1),
(2, 1),
(1, 2);

COMMIT;
