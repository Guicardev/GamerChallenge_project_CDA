/**
 * Représente un défi dans le système
 */
export interface Challenge {
  /** Identifiant unique du défi */
  id_challenge: number;

  /** Identifiant du jeu associé au défi */
  id_games: number;

  /** Identifiant du statut actuel du défi */
  id_status: number;

  /** Identifiant de l'utilisateur qui a créé le défi */
  id_user: number;

  /** Date d'ouverture du défi */
  date_open: Date;

  /** Date de fin du défi */
  date_finish: Date;

  /** Nom du défi */
  name: string;

  /** Description du défi */
  description: string;

  /** Utilisateur qui a créé le défi */
  created_by: User;

  /** Règles du jeu pour ce défi */
  rules_games: string;

  /** Statut actuel du défi */
  status: Status;

  /** Date de création (optionnel, ajouté automatiquement) */
  createdAt?: Date;

  /** Date de mise à jour (optionnel, ajouté automatiquement) */
  updatedAt?: Date;
}


/**
 * Représente un utilisateur dans le système
 */
export interface User {
  /** Identifiant unique de l'utilisateur */
  id_user: number;

  score:number

  /** Pseudo de l'utilisateur */
  pseudo: string;

  /** Email de l'utilisateur (optionnel) */
  email?: string;

  /** URL de l'avatar de l'utilisateur (optionnel) */
  avatar?: string;

  /** Date de création (optionnel, ajouté automatiquement) */
  createdAt?: Date;

  /** Date de mise à jour (optionnel, ajouté automatiquement) */
  updatedAt?: Date;
}




/**
 * Représente un statut possible pour un défi
 */
export interface Status {
  /** Identifiant unique du statut */
  id_status: number;

  /** Nom du statut */
  name: string;

  /** Description du statut (optionnel) */
  description?: string;

  /** Date de création (optionnel, ajouté automatiquement) */
  createdAt?: Date;

  /** Date de mise à jour (optionnel, ajouté automatiquement) */
  updatedAt?: Date;
}

/**
 * Représente un jeu dans le système
 */
export interface Game {
  /** Identifiant unique du jeu */
  id_game: number;

  /** Nom du jeu */
  name: string;

  /** Description du jeu */
  description: string; 

   /** Défis associés à ce jeu */
  challenges?: Challenge[];

  /** URL de l'image de fond du jeu */
  background_image: string;

  /** Date de sortie du jeu */
  release_date: Date;

  /** Date de création (optionnel, ajouté automatiquement) */
  createdAt?: Date;

  /** Date de mise à jour (optionnel, ajouté automatiquement) */
  updatedAt?: Date;
}


/**
 * Interface TypeScript pour le modèle Participation
 * Correspond à la table 'participation' dans la base de données
 */
export interface Participation {
  /** Identifiant unique de la participation */
  id_participation: number;

  /** Identifiant de l'utilisateur qui a soumis la participation */
  id_user: number;

  /** Temps réalisé pour le défi (format HH:MM:SS) */
  time_realise: string;

  /** URL de la vidéo de participation */
  video: string;

  /** Score obtenu (peut être null) */
  score: number | null;

  /** Date de création (ajouté automatiquement par Sequelize) */
  createdAt?: Date;

  /** Date de mise à jour (ajouté automatiquement par Sequelize) */
  updatedAt?: Date;
}
