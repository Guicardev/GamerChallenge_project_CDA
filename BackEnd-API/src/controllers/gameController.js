import { searchGames } from "../services/rawg.js";

export const gameController = {
    async getAllGames(req, res) {
        const term = req.query.search;

        const apiGames = await searchGames(term);

        return res.json(apiGames);
    }
}