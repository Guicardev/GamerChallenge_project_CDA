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

DROP TABLE IF EXISTS "role", "users", "status", "games", "categories", "platform", "challenge", "participation";

CREATE TABLE role(
   "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   "name" VARCHAR(30) NOT NULL,
);

CREATE TABLE users(
   "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   "pseudo" VARCHAR(30) NOT NULL UNIQUE,
   "mail" VARCHAR(50) NOT NULL UNIQUE,
   "mot_de_passe" VARCHAR(50) NOT NULL UNIQUE,
   "Avatar" VARCHAR(50),
   "biography" VARCHAR(50),
   "profil_public" VARCHAR(50),
   "id_role" INT NOT NULL REFERENCES role(id)
);

CREATE TABLE status(
   "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   "name" VARCHAR(50) NOT NULL,
   "color" VARCHAR(50) NOT NULL,
);

CREATE TABLE games(
   "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   "name" VARCHAR(100) NOT NULL,
   "description" VARCHAR(500) NOT NULL,
   "release_date" DATE NOT NULL,
);

CREATE TABLE categories(
   "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   "name" VARCHAR(50) NOT NULL,
);

CREATE TABLE platform(
   "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   "name" VARCHAR(50) NOT NULL,
);

CREATE TABLE challenge(
   "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   "name" VARCHAR(100) NOT NULL,
   "description" VARCHAR(500) NOT NULL,
   "rules_games" VARCHAR(50) NOT NULL,
   "name_autor" VARCHAR(50) NOT NULL,
   "date_create" DATETIME NOT NULL,
   "date_open" DATETIME NOT NULL,
   "date_finish" DATETIME NOT NULL,
   "id_status" INT NOT NULL REFERENCES status(id),
   "id_games" INT NOT NULL REFERENCES games(id),
);

CREATE TABLE participation(
   "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   "date_inscription" DATETIME NOT NULL,
   "temps_realise" TIME NOT NULL,
   "vidéo STRING" NOT NULL,
   "id_challenge" INT NOT NULL REFERENCES challenge(id),
   "id_user" INT NOT NULL REFERENCES users(id),
);

CREATE TABLE Créer(
   "id_user" INT NOT NULL REFERENCES users(id),
   "id_challenge" INT NOT NULL REFERENCES challenge(id),
   PRIMARY KEY("id_user", "id_challenge"),
);

CREATE TABLE Contient(
   "id_games" INT NOT NULL REFERENCES games(id),
   "id_categories" INT NOT NULL REFERENCES categories(id),
   PRIMARY KEY("id_games", "id_categories"),
);

CREATE TABLE Supporte(
   "id_games" INT NOT NULL REFERENCES games(id),
   "id_platform" INT NOT NULL REFERENCES paltform(id),
   PRIMARY KEY("id_games", "id_platform"),
);

CREATE TABLE Liker(
   "id_user" INT NOT NULL REFERENCES users(id),
   "id_challenge" INT NOT NULL REFERENCES challenge(id),
   PRIMARY KEY("id_user", "id_challenge"),
);

CREATE TABLE Vote(
   "id_user" INT NOT NULL REFERENCES users(id),
   "id_participation" INT NOT NULL REFERENCES participation(id),
   PRIMARY KEY("id_user", "id_participation"),
);
