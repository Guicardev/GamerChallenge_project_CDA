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

BEGIN,

CREATE TABLE 
DROP TABLE IF EXISTS "role", "users", "status", "games", "categories", "platform", "challenge", "participation", "vote", "liker", "content", "support";

CREATE TABLE role(
   "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   "name" TEXT NOT NULL UNIQUE,

   # contrainte 
    CONSTRAINT ck_role_name_not_empty CHECK (LENGTH(TRIM(name_role)) > 0)
);

CREATE TABLE users(
   "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   "pseudo" TEXT NOT NULL UNIQUE,
   "mail" TEXT NOT NULL UNIQUE,
   "password" TEXT NOT NULL UNIQUE,
   "avatar" VARCHAR(255),
   "biography" TEXT,
   "profil_public" BOOLEAN NOT NULL DEFAULT false,
   "id_role" INTEGER NOT NULL,

   # contrainte 
   CONSTRAINT fk_users_role FOREIGN KEY (id_role) REFERENCES role(id_role) ON DELETE RESTRICT,
   CONSTRAINT ck_pseudo_not_empty CHECK (LENGTH(TRIM(pseudo)) > 0),
   CONSTRAINT ck_pseudo_length CHECK (LENGTH(pseudo) BETWEEN 3 AND 25),
   CONSTRAINT ck_mail_format CHECK (mail ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
   CONSTRAINT ck_password_length CHECK (LENGTH(password) >= 8)
);

CREATE TABLE participation(
   "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   "date_inscription" DATE NOT NULL DEFAULT CURRENT_DATE,
   "temps_realise" INTERVAL NOT NULL,
   "video" TEXT NOT NULL,
   "score" INT,
   "id_challenge" INT NOT NULL,
   "id_user" INT NOT NULL,

   # contrainte
    CONSTRAINT fk_participation_challenge FOREIGN KEY (id_challenge) REFERENCES challenge(id_challenge) ON DELETE CASCADE,
    CONSTRAINT fk_participation_user FOREIGN KEY (id_user) REFERENCES users(id_users) ON DELETE CASCADE,
    CONSTRAINT uk_participation_user_challenge UNIQUE (id_challenge, id_user),
    CONSTRAINT ck_score_positive CHECK (score IS NULL OR score >= 0),
    CONSTRAINT ck_status_participation CHECK (status_participation IN ('registered', 'in_progress', 'completed', 'disqualified', 'withdrawn')),
    CONSTRAINT ck_video_format CHECK (video IS NULL OR video ~ '^https?://.*')
);

/*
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
*/

COMMIT;