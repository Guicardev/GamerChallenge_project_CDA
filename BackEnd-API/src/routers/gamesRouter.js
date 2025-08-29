import { Router } from "express";
import { gameController } from "../controllers/gameController.js"

const gamesRouter = Router();

gamesRouter
    .get('/', gameController.getAllGames)
    .get('/:id', gameController.getOneGame)
//     .patch('/:id', gamesController.editGame)
//     .delete('/:id', gamesController.deleteGame);

export { gamesRouter };
