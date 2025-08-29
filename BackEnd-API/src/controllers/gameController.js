import { Games } from "../../Sequelize/Associations.js";
import { searchGames } from "../services/rawg.js";

export const gameController = {
    async getAllGames(req, res) {
        const term = req.query.search;

        const apiGames = await searchGames(term);

        return res.json(apiGames);
    },

    async getOneGame(req,res) {
        const { id } = req.params
        const response = await Games.findByPk(id)
        
        
        return res.json(response)
    }
}