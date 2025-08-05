import dayjs from "dayjs";
import { scheduleNew } from "../../services/schedule-new";
import { validDate } from "../input-date/validDate";
import { schedulesDay } from "../schedule/show";

const containerModal = document.querySelector(".container-modal");
const selectedDate = document.getElementById("schedule-date");

const form = document.querySelector("form");
const formTutor = document.getElementById("form-tutor");
const formPet = document.getElementById("form-pet");
const formPhone = document.getElementById("form-phone");
const formDescription = document.getElementById("form-description-service");
const formDate = document.getElementById("form-date");
const formHour = document.getElementById("form-hour");

const today = dayjs(new Date()).format("YYYY-MM-DD");
const currentHour = dayjs(new Date()).format("HH:mm");

form.onsubmit = async (event) => {
  event.preventDefault();

  try {
    const tutor = formTutor.value.trim();
    const pet = formPet.value.trim();
    const description = formDescription.value;
    const phone = formPhone.value;

    const date = dayjs(formDate.value);
    const [hour] = formHour.value.split(":");

    const when = date.add(hour, "hour");

    const id = (new Date().getTime()).toString();

    await scheduleNew({
      id,
      tutor,
      pet,
      phone,
      description,
      when
    });

    clearForm();
    selectedDate.value = dayjs(date).format("YYYY-MM-DD");
    schedulesDay();

  } catch (error) {
    alert("Não foi possível realizar o agendamento.");
    console.log(error);
  }
  console.log("FOI")
}

formPhone.addEventListener("input", (event) => {
  let value = event.target.value;

  value = value.replace(/\D/g, "").substring(0,11);
  value = value.replace(/\D/g, '');
  value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
  value = value.replace(/(\d{5})(\d{1,4})$/, '$1-$2');
  event.target.value = value;
});

formHour.addEventListener("focusout", () => {
  if(formDate.value === today && formHour.value < currentHour) {
    return alert("Horário indisponível. Selecione outro horário.");
  }
})

validDate(formDate);

function clearForm() {
  formTutor.value = "";
  formPet.value = "";
  formPhone.value = "";
  formDescription.value = "";
  formDate.value = "";
  formHour.value = "";

  containerModal.classList.add("display-none");
}