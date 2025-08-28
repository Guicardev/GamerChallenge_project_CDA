import "dotenv/config";

const baseUrl = "https://api.rawg.io/api";
const apiKey = process.env.RAWG_API_KEY;

export const searchGames = async (term) => {
    const maxResults = 20;

    const url = `${baseUrl}/games?key=${apiKey}&page_size=${maxResults}&search=${term}`;

    const response = await fetch(url);
    const data = await response.json();

    return data.results;
}

export const getGameDetails = async (rawgId) => {
    const url = `${baseUrl}/games/${rawgId}?key=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    return data;
}
