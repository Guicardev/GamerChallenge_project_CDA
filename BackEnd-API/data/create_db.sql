BEGIN;

-- Peut être ajouter les index pour améliorer les performances !!! 

-- Suppression des tables si elles existent
DROP TABLE IF EXISTS "role", "users", "status", "games", "categories", "platform", "challenge", "participation", "vote", "liker", "content", "support" CASCADE;

-- Table rôle
CREATE TABLE "role" (
    "id_role" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "name" TEXT NOT NULL UNIQUE,

    CONSTRAINT "ck_role_name_not_empty" CHECK (LENGTH(TRIM("name")) > 0)
);

-- Table utilisateurs
CREATE TABLE "users" (
    "id_user" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "pseudo" TEXT NOT NULL UNIQUE,
    "mail" TEXT NOT NULL UNIQUE,
    "password" TEXT NOT NULL UNIQUE,
    "avatar" VARCHAR(255),
    "biography" TEXT,
    "profil_public" BOOLEAN NOT NULL DEFAULT false,
    "id_role" INT NOT NULL,

    CONSTRAINT "fk_users_role" FOREIGN KEY ("id_role") REFERENCES "role"("id_role") ON DELETE RESTRICT,
    CONSTRAINT "ck_pseudo_not_empty" CHECK (LENGTH(TRIM("pseudo")) BETWEEN 3 AND 25),
    CONSTRAINT "ck_mail_format" CHECK ("mail" ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    CONSTRAINT "ck_password_length" CHECK (LENGTH("password") >= 8)
);

-- Table status
CREATE TABLE "status" (
    "id_status" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "name" TEXT NOT NULL,
    "color" VARCHAR(7) NOT NULL DEFAULT '#089c1b',

    CONSTRAINT "ck_status_name_not_empty" CHECK (LENGTH(TRIM("name")) > 0),
    CONSTRAINT "ck_color_format" CHECK ("color" ~ '^#[0-9A-Fa-f]{6}$')
);

-- Table jeux
CREATE TABLE "games" (
    "id_games" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "release_date" DATE NOT NULL,
    "background_image" VARCHAR(255) NOT NULL,
    "rawg_id" INT,

    CONSTRAINT "ck_games_name_not_empty" CHECK (LENGTH(TRIM("name")) > 0),
    CONSTRAINT "ck_background_image_format" CHECK ("background_image" ~ '^https?://.*\.(jpg|jpeg|png|gif|webp)$')
);

-- Table catégories
CREATE TABLE "categories" (
    "id_categories" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "name" TEXT NOT NULL UNIQUE,

    CONSTRAINT "ck_categories_name_not_empty" CHECK (LENGTH(TRIM("name")) > 0)
);

-- Table plateformes
CREATE TABLE "platform" (
    "id_platform" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "name" TEXT NOT NULL UNIQUE,

    CONSTRAINT "ck_platform_name_not_empty" CHECK (LENGTH(TRIM("name")) > 0)
);

-- Table challenge
CREATE TABLE "challenge" (
    "id_challenge" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "rules_games" TEXT NOT NULL,
    "created_at" DATE NOT NULL DEFAULT CURRENT_DATE,
    "updated_at" DATE NOT NULL DEFAULT CURRENT_DATE,
    "date_open" TIMESTAMP NOT NULL,
    "date_finish" TIMESTAMP NOT NULL,
    "id_status" INT NOT NULL,
    "id_games" INT NOT NULL,
    "id_user" INT NOT NULL,

    CONSTRAINT "fk_challenge_status" FOREIGN KEY ("id_status") REFERENCES "status"("id_status") ON DELETE RESTRICT,
    CONSTRAINT "fk_challenge_games" FOREIGN KEY ("id_games") REFERENCES "games"("id_games") ON DELETE CASCADE,
    CONSTRAINT "fk_challenge_user" FOREIGN KEY ("id_user") REFERENCES "users"("id_user") ON DELETE CASCADE,
    CONSTRAINT "ck_challenge_name" CHECK (LENGTH(TRIM("name")) BETWEEN 3 AND 50),
    CONSTRAINT "ck_challenge_dates" CHECK ("date_open" <= "date_finish")
);

-- Table participation
CREATE TABLE "participation" (
    "id_participation" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "created_at" DATE NOT NULL DEFAULT CURRENT_DATE,
    "updated_at" DATE NOT NULL DEFAULT CURRENT_DATE,
    "time_realise" INTERVAL NOT NULL,
    "video" TEXT NOT NULL,
    "score" INT,
    "status_participation" TEXT NOT NULL DEFAULT 'registered',
    "id_challenge" INT NOT NULL,
    "id_user" INT NOT NULL,

    CONSTRAINT "fk_participation_challenge" FOREIGN KEY ("id_challenge") REFERENCES "challenge"("id_challenge") ON DELETE CASCADE,
    CONSTRAINT "fk_participation_user" FOREIGN KEY ("id_user") REFERENCES "users"("id_user") ON DELETE CASCADE,
    CONSTRAINT "uk_participation_user_challenge" UNIQUE ("id_challenge", "id_user"),
    CONSTRAINT "ck_score_positive" CHECK ("score" IS NULL OR "score" >= 0),
    CONSTRAINT "ck_status_participation" CHECK ("status_participation" IN ('registered','in_progress','completed','disqualified','withdrawn')),
    CONSTRAINT "ck_video_format" CHECK ("video" ~ '^https?://.*')
);

-- Tables de liaison
CREATE TABLE "support" (
    "id_games" INT NOT NULL,
    "id_platform" INT NOT NULL,

    PRIMARY KEY ("id_games", "id_platform"),
    CONSTRAINT "fk_support_games" FOREIGN KEY ("id_games") REFERENCES "games"("id_games") ON DELETE CASCADE,
    CONSTRAINT "fk_support_platform" FOREIGN KEY ("id_platform") REFERENCES "platform"("id_platform") ON DELETE CASCADE
);

CREATE TABLE "contains" (
    "id_games" INT NOT NULL,
    "id_categories" INT NOT NULL,

    PRIMARY KEY ("id_games", "id_categories"),
    CONSTRAINT "fk_contains_games" FOREIGN KEY ("id_games") REFERENCES "games"("id_games") ON DELETE CASCADE,
    CONSTRAINT "fk_contains_categories" FOREIGN KEY ("id_categories") REFERENCES "categories"("id_categories") ON DELETE CASCADE
);

CREATE TABLE "vote" (
    "id_user" INT NOT NULL,
    "id_participation" INT NOT NULL,

    PRIMARY KEY ("id_user", "id_participation"),
    CONSTRAINT "fk_vote_user" FOREIGN KEY ("id_user") REFERENCES "users"("id_user") ON DELETE CASCADE,
    CONSTRAINT "fk_vote_participation" FOREIGN KEY ("id_participation") REFERENCES "participation"("id_participation") ON DELETE CASCADE
);

CREATE TABLE "liker" (
    "id_user" INT NOT NULL,
    "id_challenge" INT NOT NULL,

    PRIMARY KEY ("id_user", "id_challenge"),
    CONSTRAINT "fk_liker_user" FOREIGN KEY ("id_user") REFERENCES "users"("id_user") ON DELETE CASCADE,
    CONSTRAINT "fk_liker_challenge" FOREIGN KEY ("id_challenge") REFERENCES "challenge"("id_challenge") ON DELETE CASCADE
);

COMMIT;
