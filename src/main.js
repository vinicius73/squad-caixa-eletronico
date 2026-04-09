import "./style.css";

const btn$ = document.querySelector("#btn-iniciar");
const value$ = document.querySelector("#value");
const hint$ = document.querySelector("#hint");
const result$ = document.querySelector("#result");

const NOTAS = [100, 20, 10, 5];

btn$.addEventListener("click", calcular);

function calcular() {
  hint$.textContent = "";
  const value = Number(value$.value);

  if (Number.isNaN(value)) {
    hint$.textContent = "Insira um número válido";
    return;
  }

  if (value % 5 != 0) {
    hint$.textContent = "Precisa ser multiplo de 5";
    return;
  }

  let result = [];
  let remain = value;

  for (let index = 0; index < NOTAS.length; index++) {
    const nota = NOTAS[index];
    const qtd = Math.floor(remain / nota);
    remain = remain % nota;

    result.push({ nota, qtd });
  }

  result$.innerHTML = "";

  for (let index = 0; index < result.length; index++) {
    const current = result[index];

    if (current.qtd <= 0) {
      continue;
    }

    const li = document.createElement("li");
    li.innerText = `${current.nota}: ${current.qtd}`;

    result$.appendChild(li);
  }
}
