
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
    // const formData = new FormData();
    // formData.append("pseudo", data.pseudo);
    // formData.append("email", data.email);
    // formData.append("password", data.password);
    // formData.append("public", String(data.public));

    // if (data.avatar){
    //   formData.append("avatar", data.avatar)
    // };
    // console.log(formData)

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