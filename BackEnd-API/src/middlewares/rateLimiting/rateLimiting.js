import rateLimit from "express-rate-limit";

// limiter général pour toute nos routes
export const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15min le temps données pour le maximum de requête
  max: 100, // c'est le nombre de requête maximum par IP, à partir de 101 blocage
  standardHeaders: true, // Retourne les infos dans les headers RateLimit-*
  legacyHeaders: false, // Désactive les anciens headers X-RateLimit-*
  message: {
    error: "Trop de requêtes",
    message: "Veuillez réessayer plus tard",
  },
});

// limiter pour la route login
export const loginLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 min le temps données pour le maximum de requête
  max: 7, // c'est le nombre de requête maximum par IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Trop de demande envoyé",
    message: "Merci de réessayer plus tard",
  },
});
// app.use("/api/auth/login", loginLimiter); ça sera à mettre sur cette route par exemple (futur route)

// limiter pour la route challenge
export const challengeLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 le temps données pour le maximum de requête
  max: 50, // c'est le nombre de requête maximum par IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Trop de demande envoyé",
    message: "Merci de réessayer plus tard",
  },
});
