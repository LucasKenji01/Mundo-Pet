import dayjs from "dayjs";

export function validDate(date) {
  const inputToday = dayjs(new Date()).format("YYYY-MM-DD");
      
  date.value = inputToday;
  date.min = inputToday;
}