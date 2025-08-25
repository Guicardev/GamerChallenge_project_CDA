const helmet = require('helmet');

const helmetMiddleware = (app) => {
  // Configuration par défaut
  app.use(helmet());

  // Content Security Policy (CSP)
  app.use(
    helmet.contentSecurityPolicy({
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: [
          "'self'",
          "https://cdn.jsdelivr.net",       // CDN libs front
          "https://cdnjs.cloudflare.com"   // Autres scripts externes
        ],
        styleSrc: [
          "'self'",
          "https://fonts.googleapis.com",  // Google Fonts
          "'unsafe-inline'"                // Si tu utilises du style inline
        ],
        fontSrc: [
          "'self'",
          "https://fonts.gstatic.com"      // Google Fonts
        ],
        imgSrc: [
          "'self'",
          "data:",                         // Images en base64
          "https://images.unsplash.com",   // Exemple images externes
          "https://cdn.jsdelivr.net"       // Images depuis CDN
        ],
        connectSrc: [
          "'self'",
          "https://api.gamerchallenge.com", // Notre API
          "wss://api.gamerchallenge.com"    // WebSocket a utilisé
        ],
        frameAncestors: ["'none'"],       // Interdit d'iframe ton site
        objectSrc: ["'none'"],            // Interdit les objets/flash
      },
    })
  );

  // Clickjacking protection
  app.use(helmet.frameguard({ action: 'deny' }));

  // XSS protection pour navigateurs anciens
  app.use(helmet.xssFilter());

  // HSTS pour HTTPS
  app.use(
    helmet.hsts({
      maxAge: 31536000,       // 1 an
      includeSubDomains: true,
      preload: true,
    })
  );
};

module.exports = helmetMiddleware;
