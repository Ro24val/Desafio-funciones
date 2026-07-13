let elemento = document.getElementById("div1");

function pintar(evento, color = "green") {
  evento.target.style.backgroundColor = color;
}

elemento.addEventListener("click", function (evento) {
  pintar(evento, "yellow");
});

// separacion para script de ejercicio de 4 colores

function colores(evento) {
  evento.target.style.backgroundColor = "black";
}

let elemento1 = document.getElementById("d1");
let elemento2 = document.getElementById("d2");
let elemento3 = document.getElementById("d3");
let elemento4 = document.getElementById("d4");

elemento1.addEventListener("click", colores);
elemento2.addEventListener("click", colores);
elemento3.addEventListener("click", colores);
elemento4.addEventListener("click", colores);

// separacion para script de ejercicio de letras

let divKey = document.getElementById("key");
let color = "";

document.addEventListener("keydown", function (evento) {
  if (evento.key === "a" || evento.key === "A") {
    color = "pink";
    divKey.style.backgroundColor = color;
  } else if (evento.key === "s" || evento.key === "S") {
    color = "orange";
    divKey.style.backgroundColor = color;
  } else if (evento.key === "d" || evento.key === "D") {
    color = "skyblue";
    divKey.style.backgroundColor = color;
  }
});

// agregar div con evento keydown
document.addEventListener("keydown", function (evento) {
  if (evento.key === "q" || evento.key === "Q") {
    let existencia = document.getElementById("purple");
    if (existencia == null) {
      let nuevoDiv = document.createElement("div");
      let body = document.querySelector("body");
      nuevoDiv.style.backgroundColor = "purple";
      nuevoDiv.id = "purple";
      nuevoDiv.style.width = "200px";
      nuevoDiv.style.height = "200px";
      nuevoDiv.style.border = "1px solid black";

      body.appendChild(nuevoDiv);
    } // evento purple
  } else if (evento.key === "w" || evento.key === "W") {
    let existencia1 = document.getElementById("grey");
    if (existencia1 == null) {
      let nuevoDiv = document.createElement("div");
      let body = document.querySelector("body");
      nuevoDiv.style.backgroundColor = "grey";
      nuevoDiv.id = "grey";
      nuevoDiv.style.width = "200px";
      nuevoDiv.style.height = "200px";
      nuevoDiv.style.border = "1px solid black";

      body.appendChild(nuevoDiv);
    } // evento brown
  } else if (evento.key === "e" || evento.key === "e") {
    let existencia2 = document.getElementById("brown");
    if (existencia2 == null) {
      let nuevoDiv = document.createElement("div");
      let body = document.querySelector("body");
      nuevoDiv.style.backgroundColor = "brown";
      nuevoDiv.id = "brown";
      nuevoDiv.style.width = "200px";
      nuevoDiv.style.height = "200px";
      nuevoDiv.style.border = "1px solid black";

      body.appendChild(nuevoDiv);
    }
  }
});
