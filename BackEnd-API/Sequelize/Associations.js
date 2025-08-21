//import Client Sequelize

import { client } from "./client.js";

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
  foreignKey: "role_id",
  as: "role",
});
Role.hasMany(User, {
  foreignKey: "role_id",
  as: "utilisateur",
});

// -------

// User --> Vote --> Participation (N,N)
User.belongsToMany(Participation, {
  through: "vote",
  foreignKey: "user_id",
  otherKey: "participation_id",
  as: "votes",
  onDelete: "CASCADE",
  timestamps: false,
});
Participation.belongsToMany(User, {
  through: "vote",
  foreignKey: "participation_id",
  otherKey: "user_id",
  as: "voted_users",
  timestamps: false,
  onDelete: "CASCADE",
});

// -------

// User --> Like --> Challenge (N,N)
User.belongsToMany(Challenge, {
  through: "like",
  foreignKey: "user_id",
  otherKey: "challenge_id",
  as: "likes",
  onDelete: "CASCADE",
  timestamps: false,
});
Challenge.belongsToMany(User, {
  through: "like",
  foreignKey: "challenge_id",
  otherKey: "user_id",
  as: "liked_by",
  onDelete: "CASCADE",
  timestamps: false,
});

// -------

//User --> Challenge (1,N)
User.hasMany(Challenge, {
  foreignKey: "user_id",
  as: "created",
});
Challenge.belongsTo(User, {
  foreignKey: "user_id",
  as: "created_by",
});

// -------

// User --> Participation (1,N)
User.hasMany(Participation, {
  foreignKey: "user_id",
  as: "submit",
});
Participation.belongsTo(User, {
  foreignKey: "user_id",
  as: "submitted_by",
});

/// ================================= \\\

//? Relations Challenge --> *

// Challenge --> Participation (1,N)
Challenge.hasMany(Participation, {
  foreignKey: "challenge_id",
  as: "proofs",
});
Participation.belongsTo(Challenge, {
  foreignKey: "challenge_id",
  as: "proofs_to",
});

// -------

// Challenge --> Games (1,N)
Challenge.belongsTo(Games, {
  foreignKey: "games_id",
  as: "concerne",
});
Games.hasMany(Challenge, {
  foreignKey: "games_id",
  as: "concerne",
});

// -------

// Challenge --> Status (1,N)
Challenge.belongsTo(Status, {
  foreignKey: "status_id",
  as: "status",
});
Status.hasMany(Challenge, {
  foreignKey: "status_id",
  as: "challenge",
});

/// ================================= \\\

//? Relations Games --> *

// Games --> Category (N,N)
Games.belongsToMany(Categories, {
  through: "contains",
  foreignKey: "games_id",
  otherKey: "categories_id",
  onDelete: "CASCADE",
  timestamps: false,
  as: "categorized_by",
});
Categories.belongsToMany(Games, {
  through: "contains",
  foreignKey: "category_id",
  otherKey: "games_id",
  onDelete: "CASCADE",
  timestamps: false,
  as: "categorize",
});

// -------

// Games --> Platform (n,N)
Games.belongsToMany(Platform, {
  through: "support",
  foreignKey: "games_id",
  otherKey: "platform_id",
  onDelete: "CASCADE",
  timestamps: false,
  as: "supported_on",
});
Platform.belongsToMany(Games, {
  through: "support",
  foreignKey: "platform_id",
  otherKey: "games_id",
  onDelete: "CASCADE",
  timestamps: false,
  as: "games_supported",
});

/* const Associations = {
  User,
  Status,
  Platform,
  Participation,
  Role,
  Games,
  Challenge,
  Categories,
  client,
};

export { Associations }*/

export {
  User,
  Status,
  Platform,
  Participation,
  Role,
  Games,
  Challenge,
  Categories,
  client,
};
