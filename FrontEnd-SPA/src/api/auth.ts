
import api from "./axios";

interface RegisterData {
    pseudo: string,
    mail: string,
    password: string,
    avatar: File | null,
    profil_public: boolean 
};

export const registerUser = async (data: RegisterData) => {

  try {
    console.log(data)

    const response = await api.post("/register", data, {
      headers: {
        "Content-Type": "application/json",
      },});

    return response;

  } catch (error) {
    console.error("Erreur lors de l'inscription :", error);
    // Renvoie l'erreur pour que le composant puisse la gérer
    throw error;
  }

  


};