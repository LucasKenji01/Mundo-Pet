const button = document.getElementById("button-open-modal");
const body = document.querySelector("body");
const containerModal = document.querySelector(".container-modal");
const modal = document.querySelector(".modal");
const closeButton = document.querySelector(".close-button");

//  Abre o modal
button.addEventListener("click", () => {
  containerModal.classList.remove("display-none");
});

//  Fecha o modal se clicar fora dele
containerModal.addEventListener("click", (event) => {
  if(!modal.contains(event.target)) {
    containerModal.classList.add("display-none");
  }
});

//  Fecha o modal pelo botão
closeButton.addEventListener("click", () => {
  containerModal.classList.add("display-none");
})

// openModal();
// fecharModal();