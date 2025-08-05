import dayjs from "dayjs";
import { scheduleFetchByDay } from "../../services/schedule-fetch-by-day";
import { scheduleRemove } from "../../services/schedule-remove";

const morning = document.getElementById("morning");
const afternoon = document.getElementById("afternoon");
const night = document.getElementById("night");

const selectedDate = document.getElementById("schedule-date");

selectedDate.value = dayjs(new Date()).format("YYYY-MM-DD");

selectedDate.addEventListener("change", () => {
  schedulesDay();
})

export async function schedulesDay() {
  const date = selectedDate.value;
  
  const dailySchedules = await scheduleFetchByDay({ date });
  // console.log(dailySchedules[0].when);

  for(let i = 0; i <= dailySchedules.length - 1; i++) {
    const item = document.createElement("div");
    item.classList.add("item");
    item.setAttribute("data-id", dailySchedules[i].id);

    const itemInfo = document.createElement("div");
    itemInfo.classList.add("item-info");
    const itemInfoHeader = document.createElement("div");
    itemInfoHeader.classList.add("item-info-header");
    const itemHour = document.createElement("p");
    itemHour.setAttribute("id", "hour");

    const itemHourStrong = document.createElement("strong");
    const hourTransformed = dayjs(dailySchedules[i].when).format("HH:mm")
    itemHourStrong.innerText = hourTransformed;
    itemHour.append(itemHourStrong);

    const divInsideItemInfoHeader = document.createElement("div");
    
    const itemPet = document.createElement("p");
    itemPet.setAttribute("id", "pet");

    const itemPetStrong = document.createElement("strong");
    itemPetStrong.innerText = dailySchedules[i].pet;
    itemPet.append(itemPetStrong);

    const itemTutor = document.createElement("p");
    itemTutor.setAttribute("id", "tutor");
    itemTutor.innerText = `/ ${dailySchedules[i].tutor}`;

    divInsideItemInfoHeader.append(itemPet, itemTutor);

    itemInfoHeader.append(itemHour, divInsideItemInfoHeader);

    const itemInfoTask = document.createElement("p");
    itemInfoTask.classList.add("item-info-task");
    itemInfoTask.innerText = dailySchedules[i].description;

    itemInfo.append(itemInfoHeader, itemInfoTask);

    const removerAgendamento = document.createElement("a");
    removerAgendamento.classList.add("remover-item");
    removerAgendamento.setAttribute("href", "#");
    removerAgendamento.innerText = "Remover Agendamento";

    item.append(itemInfo, removerAgendamento);

    const [numberHour, _] = hourTransformed.split(":");
    console.log(numberHour);

    if(Number(numberHour) >= 9 && Number(numberHour) < 13) {
      morning.append(item);
    } else if (Number(numberHour) < 19) {
      afternoon.append(item);
    } else if (Number(numberHour) <= 21) {
      night.append(item);
    }
  }
}

schedulesDay();