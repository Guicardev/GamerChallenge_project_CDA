import api from "./api"

export const createChallenge = async (challengeData) => {
    const { data } = await api.post('/api/challenge', challengeData)

    return data
}