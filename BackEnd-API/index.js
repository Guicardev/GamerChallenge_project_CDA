import "dotenv/config";
import express from "express";
import { router } from "./src/router.js";
const app = express();

//Congiguration Express
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//Environment
const port = process.env.PORT || 3000;

//Import Router / Ecoute serveur
app.use(router);

app.listen(port, () => {
  console.log(`listening at http://localhost:${port}`);
});
