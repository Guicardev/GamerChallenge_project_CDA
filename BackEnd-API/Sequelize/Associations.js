// Import models
import { Categories } from "./Models/Categories.js";
import { Challenge } from "./Models/Challenge.js";
import { Games } from "./Models/Games.js";
import { Participation } from "./Models/Participation.js";
import { Platform } from "./Models/Platform.js";
import { Role } from "./Models/Role.js";
import { Status } from "./Models/Status.js";
import { User } from "./Models/User.js";

/// ================================= \\\

//? Relations User --> #

// -------

// User --> Role (1,N)
User.belongsTo(Role, {
  foreignKey: "id_role",
  as: "role",
});
Role.hasMany(User, {
  foreignKey: "id_role",
  as: "utilisateur",
});

// -------

// User --> Vote --> Participation (N,N)
User.belongsToMany(Participation, {
  through: "vote",
  foreignKey: "id_user",
  otherKey: "id_participation",
  as: "votes",
  onDelete: "CASCADE",
  timestamps: false,
});
Participation.belongsToMany(User, {
  through: "vote",
  foreignKey: "id_participation",
  otherKey: "user_id",
  as: "voted_users",
  timestamps: false,
  onDelete: "CASCADE",
});

// -------

// User --> Like --> Challenge (N,N)
User.belongsToMany(Challenge, {
  through: "liker",
  foreignKey: "id_user",
  otherKey: "id_challenge",
  as: "likes",
  onDelete: "CASCADE",
  timestamps: false,
});
Challenge.belongsToMany(User, {
  through: "liker",
  foreignKey: "id_challenge",
  otherKey: "id_user",
  as: "liked_by",
  onDelete: "CASCADE",
  timestamps: false,
});

// -------

//User --> Challenge (1,N)
User.hasMany(Challenge, {
  foreignKey: "id_user",
  as: "created",
});
Challenge.belongsTo(User, {
  foreignKey: "id_user",
  as: "created_by",
});

// -------

// User --> Participation (1,N)
User.hasMany(Participation, {
  foreignKey: "id_user",
  as: "submit",
});
Participation.belongsTo(User, {
  foreignKey: "id_user",
  as: "submitted_by",
});

/// ================================= \\\

//? Relations Challenge --> *

// Challenge --> Participation (1,N)
Challenge.hasMany(Participation, {
  foreignKey: "id_challenge",
  as: "proofs",
});
Participation.belongsTo(Challenge, {
  foreignKey: "id_challenge",
  as: "proofs_to",
});

// -------

// Challenge --> Games (1,N)
Challenge.belongsTo(Games, {
  foreignKey: "id_games",
  as: "concerne",
});
Games.hasMany(Challenge, {
  foreignKey: "id_games",
  as: "concerne",
});

// -------

// Challenge --> Status (1,N)
Challenge.belongsTo(Status, {
  foreignKey: "id_status",
  as: "status",
});
Status.hasMany(Challenge, {
  foreignKey: "id_status",
  as: "challenge",
});

/// ================================= \\\

//? Relations Games --> *

// Games --> Category (N,N)
Games.belongsToMany(Categories, {
  through: "contains",
  foreignKey: "id_games",
  otherKey: "id_categories",
  onDelete: "CASCADE",
  timestamps: false,
  as: "categorized_by",
});
Categories.belongsToMany(Games, {
  through: "contains",
  foreignKey: "id_categories",
  otherKey: "id_games",
  onDelete: "CASCADE",
  timestamps: false,
  as: "categorize",
});

// -------

// Games --> Platform (n,N)
Games.belongsToMany(Platform, {
  through: "support",
  foreignKey: "id_games",
  otherKey: "id_platform",
  onDelete: "CASCADE",
  timestamps: false,
  as: "supported_on",
});
Platform.belongsToMany(Games, {
  through: "support",
  foreignKey: "id_platform",
  otherKey: "id_games",
  onDelete: "CASCADE",
  timestamps: false,
  as: "games_supported",
});


export {
  User,
  Status,
  Platform,
  Participation,
  Role,
  Games,
  Challenge,
  Categories,
};
