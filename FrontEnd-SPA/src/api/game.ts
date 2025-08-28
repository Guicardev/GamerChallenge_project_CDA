import api from "./api"

export const searchGames = async (term: string) => {
    const {data} = await api.get(`/api/game?search=${term}`)
    return data
}