import { scheduleRemove } from "../../services/schedule-remove";

const periods = document.querySelectorAll(".period");

periods.forEach((period) => {
  period.addEventListener("click", (event) => {
    if (event.target.classList.contains("remover-item")) {
      const item = event.target.closest("div");
      const { id } = item.dataset;

      if (id) {
        const isConfirm = confirm("Tem certeza que deseja cancelar esse agendamento?");

        if (isConfirm) {
          scheduleRemove(id);
          item.remove();
        }
      }
    }
  })
})