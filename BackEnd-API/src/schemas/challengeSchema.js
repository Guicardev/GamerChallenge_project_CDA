import Joi from "joi";

const challengeSchemas = Joi.object({
  name: Joi.string().min(3).max(50).required().messages({
    "string.base": "Le nom doit être une chaîne de caractères",
    "string.empty": "Le nom ne peut pas être vide",
    "string.min": "Le nom doit comporter au moins 3 caractères",
    "string.max": "Le nom ne peut pas dépasser 50 caractères",
    "any.required": "Le nom est obligatoire",
  }),

  description: Joi.string().required().messages({
    "string.base": "La description doit être une chaîne de caractères",
    "string.empty": "La description ne peut pas être vide",
    "any.required": "La description est obligatoire",
  }),

  rules_games: Joi.string().required().messages({
    "string.base": "Les règles doivent être une chaîne de caractères",
    "string.empty": "Les règles ne peuvent pas être vides",
    "any.required": "Les règles sont obligatoires",
  }),

  date_open: Joi.date().required().messages({
    "date.base": "La date d'ouverture doit être une date valide",
    "any.required": "La date d'ouverture est obligatoire",
  }),

  date_finish: Joi.date().required().greater(Joi.ref("date_open")).messages({
    "date.base": "La date de fin doit être une date valide",
    "date.greater": "La date de fin doit être après la date d'ouverture",
    "any.required": "La date de fin est obligatoire",
  }),

  id_user: Joi.number().integer().required().messages({
    "number.base": "L'identifiant de l'utilisateur doit être un nombre",
    "number.integer": "L'identifiant de l'utilisateur doit être un entier",
    "any.required": "L'identifiant de l'utilisateur est obligatoire",
  }),

  id_games: Joi.number().integer().required().messages({
    "number.base": "L'identifiant du jeu doit être un nombre",
    "number.integer": "L'identifiant du jeu doit être un entier",
    "any.required": "L'identifiant du jeu est obligatoire",
  }),

  id_status: Joi.number().integer().required().messages({
    "number.base": "L'identifiant du statut doit être un nombre",
    "number.integer": "L'identifiant du statut doit être un entier",
    "any.required": "L'identifiant du statut est obligatoire",
  }),
});

export { challengeSchemas };
