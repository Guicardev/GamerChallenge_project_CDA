import "dotenv/config";
import express from "express";
import cors from "cors";
import { helmetMiddleware } from "./src/middlewares/helmet/helmet.js";
import { router } from "./src/router.js";
import { notFound } from "./src/middlewares/errors/notFound.js";
import { errorHandler } from "./src/middlewares/errors/errorHandler.js";
import { limiter } from "./src/middlewares/rateLimiting/rateLimiting.js";

const app = express();

// Ici on vient indiquer que tous le monde à le droit à se connecter à notre API
// app.use(
//     cors('*')
// );

// On vient limiter par des autorisations
app.use(
  cors({
    // Les URL autorisés à nous requêter
    origin: [
      "http://localhost:5500",
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:5174",
      "http://127.0.0.1:5174",
    ],
  })
);

//Congiguration Express
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// middleware de test controller car pas d'authentification encore faire à supprimer une fois jwt
app.use((req, res, next) => {
  req.user = { id: 1, role: "admin" }; // simulation du role admin
  next();
});

// Application Helmet
helmetMiddleware(app);

// Middleware rateLiming général
app.use(limiter);

//Import Router / Ecoute serveur
app.use(router);

// Middleware 404
app.use(notFound);

// Middleware global des erreurs
app.use(errorHandler);

// Environment
const internalPort = process.env.PORT_INTERNAL; /*|| 3000;*/
const proxyPort = process.env.PORT_PROXY; /*||8080;*/

app.listen(internalPort, () => {
  console.log(`Backend listening locally at http://localhost:${internalPort}`);
  console.log(`Access it via Nginx proxy at http://localhost:${proxyPort}/api`);
});
