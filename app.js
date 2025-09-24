// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];

// Cargar desde localStorage al iniciar
window.onload = function () {
  const almacenados = localStorage.getItem("amigos");
  if (almacenados) {
    amigos = JSON.parse(almacenados);
    actualizarLista();
  }
};

function agregarNombre() {
  const input = document.querySelector(AgregarAmigo);
  const nombre = input.value.trim();

  if (nombre === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }

  if (amigos.length >= 5) {
    alert("Solo se pueden agregar hasta 5 nombres.");
    return;
  }

  if (amigos.includes(nombre)) {
    alert("Este nombre ya ha sido agregado.");
    return;
  }

  amigos.push(nombre);
  localStorage.setItem("amigos", JSON.stringify(amigos));
  input.value = "";
  actualizarLista();
}

function actualizarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  for (let i = 0; i < amigos.length; i++) {
    const item = document.createElement("li");
    item.textContent = amigos[i];
    lista.appendChild(item);
  }
}

function sortearAmigo() {
  const resultado = document.getElementById("resultado");

  if (amigos.length === 0) {
    alert("Agrega al menos un nombre antes de sortear.");
    return;
  }

  const indice = Math.floor(Math.random() * amigos.length);
  const nombreSorteado = amigos[indice];

  resultado.innerHTML = `🎉 El amigo secreto es: ${nombreSorteado}`;
}

function reiniciarLista() {
  amigos = [];
  localStorage.removeItem("amigos");
  actualizarLista();
  document.getElementById("resultado").innerHTML = "";
}