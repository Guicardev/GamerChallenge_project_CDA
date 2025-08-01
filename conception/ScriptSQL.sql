/* TODO Script brut , a verifier avant lancement */ 
/*
BEGIN;

CREATE TABLE visitor (
    "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "email" TEXT UNIQUE NOT NULL,
    "password" TEXT NOT NULL CHECK ("password" ~ '^.{8,}$'),
    "name" TEXT NOT NULL, 
    "address" TEXT NOT NULL,
    "zip_code" TEXT NOT NULL CHECK ("zip_code" ~ '^\d{5}$'),
    "city" TEXT NOT NULL 
);

CREATE INDEX idx_visitor_email ON visitor(email);

CREATE TABLE product (
    "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "label" TEXT NOT NULL,
    "price" FLOAT NOT NULL CHECK ("price" > 0),
    "price_with_taxes" FLOAT NOT NULL CHECK ("price_with_taxes" > "price")
);

CREATE TABLE invoice (
    "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "issued_at" TIMESTAMPTZ NOT NULL,
    "paid_at" TIMESTAMPTZ NULL,
    "visitor_id" INT REFERENCES visitor(id)
);

CREATE INDEX idx_invoice_visitor_id ON invoice(visitor_id);
CREATE INDEX idx_invoice_issued_at ON invoice(issued_at);
CREATE INDEX idx_invoice_paid_at ON invoice(paid_at);

CREATE TABLE invoice_line (
    "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "quantity" INT NOT NULL,
    "invoice_id" INT REFERENCES invoice(id),
    "product_id" INT REFERENCES product(id)
);

COMMIT;
*/

CREATE TABLE role(
   "id_role" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   "name_role" VARCHAR(30) NOT NULL,
);

CREATE TABLE Users(
   "id_user" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   "pseudo" VARCHAR(30) NOT NULL,
   "mail" VARCHAR(50) NOT NULL UNIQUE,
   "mot_de_passe" VARCHAR(50) NOT NULL UNIQUE,
   "Avatar" VARCHAR(50),
   "biography" VARCHAR(50),
   "profil_public" VARCHAR(50),
   "id_role" INT NOT NULL REFERENCES "role" ("id_role")
);

CREATE TABLE Status(
   id_status INT,
   name VARCHAR(50) NOT NULL,
   color VARCHAR(50) NOT NULL,
   PRIMARY KEY(id_status)
);

CREATE TABLE Games(
   id_games INT,
   name VARCHAR(100) NOT NULL,
   description VARCHAR(500) NOT NULL,
   release_date DATE NOT NULL,
   PRIMARY KEY(id_games)
);

CREATE TABLE categories(
   id_categories INT,
   name VARCHAR(50) NOT NULL,
   PRIMARY KEY(id_categories)
);

CREATE TABLE plateform(
   id_platform INT,
   name VARCHAR(50) NOT NULL,
   PRIMARY KEY(id_platform)
);

CREATE TABLE Challenge(
   id_challenge INT,
   name VARCHAR(100) NOT NULL,
   description VARCHAR(500) NOT NULL,
   rules_games VARCHAR(50) NOT NULL,
   name_autor VARCHAR(50) NOT NULL,
   date_create DATETIME NOT NULL,
   date_open DATETIME NOT NULL,
   date_finish DATETIME NOT NULL,
   id_status INT NOT NULL,
   id_games INT NOT NULL,
   PRIMARY KEY(id_challenge),
   FOREIGN KEY(id_status) REFERENCES Status(id_status),
   FOREIGN KEY(id_games) REFERENCES Games(id_games)
);

CREATE TABLE Participation(
   id_participation INT,
   date_inscription DATETIME NOT NULL,
   temps_realise TIME NOT NULL,
   vidéo STRING NOT NULL,
   id_challenge INT NOT NULL,
   id_user INT NOT NULL,
   PRIMARY KEY(id_participation),
   FOREIGN KEY(id_challenge) REFERENCES Challenge(id_challenge),
   FOREIGN KEY(id_user) REFERENCES Users(id_user)
);

CREATE TABLE Créer(
   id_user INT,
   id_challenge INT,
   PRIMARY KEY(id_user, id_challenge),
   FOREIGN KEY(id_user) REFERENCES Users(id_user),
   FOREIGN KEY(id_challenge) REFERENCES Challenge(id_challenge)
);

CREATE TABLE Contient(
   id_games INT,
   id_categories INT,
   PRIMARY KEY(id_games, id_categories),
   FOREIGN KEY(id_games) REFERENCES Games(id_games),
   FOREIGN KEY(id_categories) REFERENCES categories(id_categories)
);

CREATE TABLE Supporte(
   id_games INT,
   id_platform INT,
   PRIMARY KEY(id_games, id_platform),
   FOREIGN KEY(id_games) REFERENCES Games(id_games),
   FOREIGN KEY(id_platform) REFERENCES plateform(id_platform)
);

CREATE TABLE Liker(
   id_user INT,
   id_challenge INT,
   PRIMARY KEY(id_user, id_challenge),
   FOREIGN KEY(id_user) REFERENCES Users(id_user),
   FOREIGN KEY(id_challenge) REFERENCES Challenge(id_challenge)
);

CREATE TABLE Vote(
   id_user INT,
   id_participation INT,
   PRIMARY KEY(id_user, id_participation),
   FOREIGN KEY(id_user) REFERENCES Users(id_user),
   FOREIGN KEY(id_participation) REFERENCES Participation(id_participation)
);
