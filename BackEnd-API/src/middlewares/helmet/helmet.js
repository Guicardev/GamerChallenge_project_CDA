import helmet from "helmet";

const helmetMiddleware = (app) => {
  app.use(
    helmet({
      //  Content Security Policy
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],

          // Scripts autorisés
          scriptSrc: [
            "'self'",
            "https://cdn.jsdelivr.net",
            "https://cdnjs.cloudflare.com",
            "https://www.youtube.com",
            "https://www.youtube-nocookie.com",
          ],

          // Styles
          styleSrc: [
            "'self'",
            "https://fonts.googleapis.com",
            //"'unsafe-inline'", (faille XSS a enlever en prod)
          ],

          // Fonts
          fontSrc: ["'self'", "https://fonts.gstatic.com"],

          // Images
          imgSrc: [
            "'self'",
            "data:",
            "https://images.unsplash.com",
            "https://cdn.jsdelivr.net",
            "https://i.ytimg.com",   // miniatures YouTube
            "https://media.rawg.io", // jaquettes RAWG
          ],

          // API externes / WebSockets
          connectSrc: [
            "'self'",
            "https://api.gamerchallenge.com",
            "wss://api.gamerchallenge.com",
            "https://api.rawg.io", // API RAWG
          ],

          // Frames (YouTube embeds)
          frameSrc: [
            "'self'",
            "https://www.youtube.com",
            "https://www.youtube-nocookie.com",
          ],

          // Interdictions strictes
          objectSrc: ["'none'"],
          frameAncestors: ["'none'"],
        },
      },

      // Politique Referrer (vie privée)
      referrerPolicy: { policy: "no-referrer" },

      // Politiques Cross-Origin
      crossOriginResourcePolicy: { policy: "same-origin" },
      crossOriginOpenerPolicy: { policy: "same-origin" },
      crossOriginEmbedderPolicy: { policy: "require-corp" },

      // HTTPS Strict Transport Security
      strictTransportSecurity: {
        maxAge: 31536000, // 1 an
        includeSubDomains: true,
        preload: true,
      },

      // Autres protections
      xPoweredBy: false, // masquer Express
    })
  );
};

export { helmetMiddleware };
