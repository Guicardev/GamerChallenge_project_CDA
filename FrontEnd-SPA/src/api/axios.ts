import axios from "axios";

 const api = axios.create({
    baseURL : 'http://localhost:3000',
    headers: {
    "Content-Type": "application/json", // Par défaut, sera écrasé pour les FormData
  },
})

export default api 