// les variables
const firstNombre = document.querySelector(".firstNombre");
const operation = document.querySelector(".operation");
const secondeNombre = document.querySelector(".secondeNombre");

const resultat = document.querySelector("#resultat");
const soumettre = document.querySelector("#button");

// fonction qui génère les nombres de -15 à 0
function generate_number_negatif() {
  return Math.floor(Math.random() * (1 - 15 + 1)) + 1;
}

// fonction qui génère les nombres de 1 à 15
function generate_number_positif() {
  return Math.floor(Math.random() * (15 - 1 + 1)) + 1;
}

//fonction qui génère les signes d'opétions
function opoerators_signe() {
  const operators = ["+", "-", "*", "/"];
  const randIndex = Math.floor(Math.random() * operators.length);
  return operators[randIndex];
}

firstNombre.textContent = generate_number_negatif();
operation.textContent = opoerators_signe();
secondeNombre.textContent = generate_number_positif();
let trueResultat =
  firstNombre.textContent + operation.textContent + secondeNombre.textContent;
trueResultat = eval(trueResultat);

//controle du résultat
soumettre.addEventListener("click", () => {
  if (resultat.value == trueResultat) {
    resultat.style.backgroundColor = "green";
    resultat.textContent = "";
  } else {
    resultat.style.backgroundColor = "red";
    resultat.textContent = "";
  }
  setTimeout(() => {
    location.reload();
  }, 1000);
});
