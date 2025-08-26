import joi from "joi";

const userSchema = joi.object({
  pseudo: joi.string().min(3).max(25).required().messages({
    "string.empty": "Le pseudo est requis",
    "string.min": "Le pseudo doit contenir au moins 3 caractères",
    "string.max": "Le pseudo ne peut pas dépasser 25 caractères",
  }),

  mail: joi.string().email().required().messages({
    "string.email": "L'email n'est pas valide",
    "string.empty": "L'email est requis",
  }),

  password: joi.string().min(8).required().messages({
    "string.min": "Le mot de passe doit contenir au moins 8 caractères",
    "string.empty": "Le mot de passe est requis",
  }),

  biography: joi.string().allow("", null),
  avatar: joi.string().uri().allow("", null),
  profil_public: joi.boolean().default(false),
});

const loginSchema = joi.object({
  pseudo: joi.string().min(3).max(25).required().messages({
    "string.empty": "Le pseudo est requis",
    "string.min": "Le pseudo doit contenir au moins 3 caractères",
    "string.max": "Le pseudo ne peut pas dépasser 25 caractères",
  }),
  password: joi.string().min(8).required().messages({
    "string.empty": "Le mot de passe est requis",
  }),
});

export { userSchema, loginSchema };
