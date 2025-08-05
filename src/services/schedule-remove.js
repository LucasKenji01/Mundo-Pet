import { apiConfig } from "./api-config";

export async function scheduleRemove(id) {
  try {
    await fetch(`${apiConfig.baseURL}/schedules/${id.toString()}`, {
      method: "DELETE",
    })
  } catch (error) {
    console.log(error);
    alert("Não foi possível remover. Tente novamente mais tarde.");
  }
}
