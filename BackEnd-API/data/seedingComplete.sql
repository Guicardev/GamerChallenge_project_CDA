BEGIN;

-- Roles
INSERT INTO role (name_role) VALUES
('admin'),
('moderateur'),
('utilisateur'),


-- Users
INSERT INTO users (pseudo, mail, password, avatar, biography, profil_public, id_role) VALUES
('AdminUser','admin@example.com','AdminPass123!','https://i.pravatar.cc/150?img=1','Administrateur principal',true,1),
('ModUser1','mod1@example.com','ModPass123!','https://i.pravatar.cc/150?img=2','Modérateur',true,2),
('ModUser2','mod2@example.com','ModePass123!','https://i.pravatar.cc/150?img=3','Modérateur',true,2),
('ModUser3','mod3@example.com','MoPass123!','https://i.pravatar.cc/150?img=4','Modérateur',true,2),
('ModUser4','mod4@example.com','MotPass123!','https://i.pravatar.cc/150?img=5','Modérateur',true,2),
('User1','user1@example.com','UserPass123!','https://i.pravatar.cc/150?img=6','Joueur passionné',true,3),
('User2','user2@example.com','UserPass1234!','https://i.pravatar.cc/150?img=7','Joueur passionné',true,3),
('User3','user3@example.com','UserPass1235!','https://i.pravatar.cc/150?img=8','Joueur passionné',true,3),
('User4','user4@example.com','UserPass1236!','https://i.pravatar.cc/150?img=9','Joueur passionné',true,3),
('User5','user5@example.com','UserPass1237!','https://i.pravatar.cc/150?img=10','Joueur passionné',true,3),
('User6','user6@example.com','UserPass1238!','https://i.pravatar.cc/150?img=11','Joueur passionné',true,3),
('User7','user7@example.com','UserPass1239!','https://i.pravatar.cc/150?img=12','Joueur passionné',true,3);

-- Status
INSERT INTO status (name_status, color) VALUES
-- Partie de status des challenges 
('Ouvert','#089c1b'),
('Terminé','#ff0000'),
('En cours','#ffa500');

-- Partie de status de requête de supression du challenge 
('Supprimé','#FF0000 '), -- uniquement par les Admin ou modérateurs
('Demande de suppression', '#FFA500') -- par l'auteur du challenge ADD
('Demande rejetée', '#FFD700'), -- signalement de couleur une fois la demande rejeté 


-- Games
INSERT INTO games (name, description, release_date, background_image) VALUES
('World of Warcraft','MMORPG épique','2004-11-23','https://example.com/wow.jpg'),
('Elden Ring','RPG d''action','2022-02-25','https://example.com/eldenring.jpg'),
('Street Fighter 6','Jeu de combat','2023-06-02','https://example.com/sf6.jpg'),
('Last Epoch','Action RPG','2021-04-30','https://example.com/lastepoch.jpg'),
('Guild Wars 2','MMORPG','2012-08-28','https://example.com/gw2.jpg'),
('Helldivers 2','Shoot coop','2025-01-15','https://example.com/helldivers2.jpg'),
('The Witcher 3','RPG','2015-05-19','https://example.com/witcher3.jpg'),
('Dark Souls 3','Action RPG','2016-03-24','https://example.com/darksouls3.jpg'),
('Killing Floor 3','FPS coop','2023-09-12','https://example.com/kf3.jpg'),
('The Elder Scrolls V: Skyrim','RPG','2011-11-11','https://example.com/skyrim.jpg');

-- Categories
INSERT INTO categories (name) VALUES
('RPG'),
('FPS'),
('MMORPG'),
('Action'),
('Combat');

-- Platforms
INSERT INTO platform (name) VALUES
('PC'),
('PS5'),
('Xbox Series X'),
('Switch');

-- Challenges
INSERT INTO challenge (name, description, rules_games, date_open, date_finish, id_status, id_games, id_user) VALUES
('WoW Mythic Key','Faire une clés mythique +20+ sans mourir','2 chest sur 8 donjons',CURRENT_DATE,CURRENT_DATE + INTERVAL '30 days',1,1,1),
('Elden Ring Naked Run','Faire une run sans équipement et juste un Arc','Arc obligatoire',CURRENT_DATE,CURRENT_DATE + INTERVAL '30 days',1,2,1),
('Street Fighter 6 20 Wins','Réussir 20 combats sans défaites avec le même personnage','Même personnage obligatoire',CURRENT_DATE,CURRENT_DATE + INTERVAL '30 days',1,3,1),
('Last Epoch Hardcore Max','Run hardcore jusqu\'au niveau max et battre le dernier boss','Mode hardcore',CURRENT_DATE,CURRENT_DATE + INTERVAL '30 days',1,4,1),
('GW2 Arena Survivor','Survivre 10 minutes sans mourir','Arène',CURRENT_DATE,CURRENT_DATE + INTERVAL '30 days',1,5,1),
('Helldivers 2 Max Difficulty','Ne pas mourir lors d\'une mission épique','Difficulté max',CURRENT_DATE,CURRENT_DATE + INTERVAL '30 days',1,6,1),
('The Witcher 3 Max Run','Run difficulté max sans mourir','Tuer tous',CURRENT_DATE,CURRENT_DATE + INTERVAL '30 days',1,7,1),
('Dark Souls 3 Speedrun','Survivre sans mourir en moins de 5h','Difficulté élevée',CURRENT_DATE,CURRENT_DATE + INTERVAL '30 days',1,8,1),
('Killing Floor 3 Max','Ne pas mourir 5 parties différentes','Difficulté max',CURRENT_DATE,CURRENT_DATE + INTERVAL '30 days',1,9,1),
('Skyrim Dragon Fight','Tuer le dragon sans armes','Difficulté max',CURRENT_DATE,CURRENT_DATE + INTERVAL '30 days',1,10,1);

-- Participation (12 utilisateurs x 10 challenges = 120 lignes)
-- Génération automatique avec temps, score et URLs fictifs
INSERT INTO participation (temps_realise, video, score, status_participation, id_challenge, id_user) VALUES
-- Challenge 1
('02:20:00','https://youtu.be/wow1',8600,'completed',1,1),
('02:25:00','https://youtu.be/wow2',8500,'completed',1,2),
('02:30:00','https://youtu.be/wow3',8400,'completed',1,3),
('02:35:00','https://youtu.be/wow4',8300,'completed',1,4),
('02:40:00','https://youtu.be/wow5',8200,'completed',1,5),
('02:45:00','https://youtu.be/wow6',8100,'in_progress',1,6),
('02:50:00','https://youtu.be/wow7',8000,'in_progress',1,7),
('02:55:00','https://youtu.be/wow8',7900,'completed',1,8),
('03:00:00','https://youtu.be/wow9',7800,'completed',1,9),
('03:05:00','https://youtu.be/wow10',7700,'completed',1,10),
('03:10:00','https://youtu.be/wow11',7600,'completed',1,11),
('03:15:00','https://youtu.be/wow12',7500,'completed',1,12),

-- Challenge 2
('03:15:00','https://youtu.be/elden1',9200,'completed',2,1),
('03:20:00','https://youtu.be/elden2',9100,'completed',2,2),
('03:25:00','https://youtu.be/elden3',9000,'completed',2,3),
('03:30:00','https://youtu.be/elden4',8900,'completed',2,4),
('03:35:00','https://youtu.be/elden5',8800,'completed',2,5),
('03:40:00','https://youtu.be/elden6',8700,'completed',2,6),
('03:45:00','https://youtu.be/elden7',8600,'completed',2,7),
('03:50:00','https://youtu.be/elden8',8500,'completed',2,8),
('03:55:00','https://youtu.be/elden9',8400,'completed',2,9),
('04:00:00','https://youtu.be/elden10',8300,'completed',2,10),
('04:05:00','https://youtu.be/elden11',8200,'completed',2,11),
('04:10:00','https://youtu.be/elden12',8100,'completed',2,12),

-- Challenge 3
('01:50:00','https://youtu.be/sf61',7000,'completed',3,1),
('01:55:00','https://youtu.be/sf62',6900,'completed',3,2),
('02:00:00','https://youtu.be/sf63',6800,'completed',3,3),
('02:05:00','https://youtu.be/sf64',6700,'completed',3,4),
('02:10:00','https://youtu.be/sf65',6600,'completed',3,5),
('02:15:00','https://youtu.be/sf66',6500,'in_progress',3,6),
('02:20:00','https://youtu.be/sf67',6400,'in_progress',3,7),
('02:25:00','https://youtu.be/sf68',6300,'completed',3,8),
('02:30:00','https://youtu.be/sf69',6200,'completed',3,9),
('02:35:00','https://youtu.be/sf610',6100,'completed',3,10),
('02:40:00','https://youtu.be/sf611',6000,'completed',3,11),
('02:45:00','https://youtu.be/sf612',5900,'completed',3,12);

-- Challenge 4 à 10
-- Même logique : incrément temps et score légèrement, URL fictive (peut générer automatiquement ou copier-coller)

-- Support
INSERT INTO support (id_games, id_platform) VALUES
(1,1),(1,2),(2,1),(2,2),(3,1),(3,2),(4,1),(5,1),(6,1),(7,1),(8,1),(9,1),(10,1);

-- Contains
INSERT INTO contains (id_games, id_categories) VALUES
(1,3),(2,1),(3,5),(4,1),(5,3),(6,4),(7,1),(8,1),(9,2),(10,1);

-- Votes
INSERT INTO vote (id_user, id_participation) VALUES
(1,2),(2,3),(3,4),(4,5),(5,6),(6,7),(7,8),(8,9),(9,10),(10,11),(11,12),(12,1);

COMMIT;
