import rateLimit from "express-rate-limit";

// limiter général pour toute nos routes
export const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15min le temps données pour le maximum de requête
  max: 100, // c'est le nombre de requête maximum par IP, à partir de 101 blocage
  standardHeaders: true, // Retourne les infos dans les headers RateLimit-*
  legacyHeaders: false, // Désactive les anciens headers X-RateLimit-*
  message: {
    status: 429,
    message: "Désolé vous avez lancer trop de requête, revenez plus tards",
  },
});


