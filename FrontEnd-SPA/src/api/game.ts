import type { Challenge } from "../utils/@types/@types"
import api from "./api"

export const searchGames = async (term: string) => {
    const {data} = await api.get(`/api/game?search=${term}`)
    return data
}

export const getGameById= async (id:number) => {
    const { data } = await api.get(`/api/game/${id}`)
    
    
    return data
}