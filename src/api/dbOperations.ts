import { fetchApi } from ".";

export async function getDoctorByNPI(npi: string) {
  // This function calls the endpoint defined in mm-api's dbOperations.routes.js
  return fetchApi(`/db/doctor/npi/${npi}`); 
}