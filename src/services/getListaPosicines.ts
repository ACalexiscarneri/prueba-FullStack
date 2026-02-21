import { axiosApi } from "./api"

export const getPosiciones = async () => {
    try{
        const posiciones = await axiosApi.get("/api/jobs/get-list")
        return posiciones.data;
    }catch(error){
     console.log("Error al listar psiciones" , error)
     throw error;
    }
}