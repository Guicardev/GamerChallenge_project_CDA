import 'dotenv/config';
import e from 'express';
import { router } from './src/router.js';
const app = e();

//Congiguration Express
app.use(e.json());
app.use(e.urlencoded({ extended: true }));

//Environment
const port = process.env.PORT;

//Import Router / Ecoute serveur
app.use(router);

app.listen(port, () => {
    console.log(`listening at http://localhost:${port}`);
});
