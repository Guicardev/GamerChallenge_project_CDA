import api from "./api"

interface RegisterData {
  pseudo: string,
  mail: string,
  password: string,
  avatar: File | null,
  profil_public: boolean
};

interface LoginData {
  
  mail: string,
  password: string,
}

export const registerUser = async (data: RegisterData) => {

  try {
    console.log(data)

    const response = await api.post("/api/register", data)

    return response

  } catch (error) {
    console.error("Erreur lors de l'inscription :", error)
    // Renvoie l'erreur pour que le composant puisse la gérer
    throw error
  }

}

export const loginUser = async ({ mail, password }: LoginData) => {
  const response = await api.post('/api/login', { mail, password })

  const jwt = response.data.token

  localStorage.setItem('token', jwt)
  api.defaults.headers.common["Authorization"] = `Bearer ${jwt}`
}

export const logoutUser = async () => {
  localStorage.removeItem('token')
  api.defaults.headers.common["Authorization"] = ''
}