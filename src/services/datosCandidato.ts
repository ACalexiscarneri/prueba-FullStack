import { axiosApi } from "./api"

export const getDatos = async (email:string) =>{
 try{
   const response = await axiosApi.get("/api/candidate/get-by-email",{
    params:{email}
   })
   console.log(response.data)
   return response.data;

 }catch(error){
 console.log("Error al obtener datos:", error)
 throw error;
 }
}


interface ApplyBody {
  uuid: string;
  jobId: string;
  candidateId: string;
  applicationId: number;
  repoUrl: string;
}

export const applyToJob = async (body: ApplyBody) => {
  const response = await axiosApi.post(
    "/api/candidate/apply-to-job",
    body
  );
  
  return response.data;
};