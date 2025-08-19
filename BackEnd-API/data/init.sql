-- Créer le rôle et la base de données
CREATE ROLE gamer_user WITH LOGIN PASSWORD 'mon_mot_de_passe_secure' CREATEDB;
CREATE DATABASE GamerChallenge WITH OWNER gamer_user;
GRANT ALL PRIVILEGES ON DATABASE GamerChallenge TO gamer_user;