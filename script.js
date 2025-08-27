const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const lista = document.querySelector("#task-list");

input.addEventListener("focus", () => {
  input.style.borderColor = "red"
})

form.addEventListener("submit",  (e) => {
  e.preventDefault();
  const div = document.createElement("div");
  div.style.display = "flex";
  div.style.gap = "10px";

  div.addEventListener("mouseover", () => {
    div.style.backgroundColor = "red";
  })
  div.addEventListener("mouseout", () => {
    div.style.backgroundColor = "#fff";
  })

  const itemDaLista = document.createElement("li");
  const botao = document.createElement("button");

  botao.addEventListener("click", (e) => {
    lista.removeChild(div);
  })

  itemDaLista.innerText = input.value;
  botao.innerText = "Remover"

  div.addEventListener("click", () => {
    itemDaLista.classList.toggle("line-through");
  })

  div.appendChild(itemDaLista);
  div.appendChild(botao);

  lista.appendChild(div);
});





