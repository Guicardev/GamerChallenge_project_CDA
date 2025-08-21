import "dotenv/config";
import express from "express";
import { router } from "./src/router.js";
import { notFound } from "./src/middlewares/errors/notFound.js";
import { errorHandler } from "./src/middlewares/errors/errorHandler.js";

const app = express();

//Congiguration Express
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//Environment
const port = process.env.PORT;

//Import Router / Ecoute serveur
app.use(router);

// Middleware 404
app.use(notFound);

// Middleware global des erreurs
app.use(errorHandler);

app.listen(port, () => {
  console.log(`listening at http://localhost:${port}`);
});
