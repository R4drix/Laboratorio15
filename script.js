// ===========================
// --- EJERCICIO 3 ---
console.log(document.querySelector("h2").textContent);

// ---------------------------
// --- EJERCICIO 4 ---
document.querySelectorAll("p").forEach(p => {
    p.textContent = "Texto actualizado dinámicamente";
});

// ---------------------------
// --- EJERCICIO 5 ---
const img = document.querySelector("img");
img.src = "https://via.placeholder.com/200";
img.alt = "Imagen cambiada";

// ---------------------------
// --- EJERCICIO 6 ---
document.querySelectorAll("li").forEach(li => {
    li.classList.add("resaltado");
    li.classList.remove("oculto");
});

// ---------------------------
// --- EJERCICIO 7 ---
const ul = document.getElementById("lista1");
for (const li of ul.children) {
    console.log(li.textContent);
}

// ---------------------------
// --- EJERCICIO 8 ---
const colores = ["lightblue", "lightgreen", "lightpink"];
document.querySelectorAll("div.box").forEach((div, i) => {
    div.style.backgroundColor = colores[i % colores.length];
});

// ---------------------------
// --- EJERCICIO 9 ---
const nuevoP = document.createElement("p");
nuevoP.textContent = "Elemento insertado con JS";
document.body.appendChild(nuevoP);

// ---------------------------
// --- EJERCICIO 10 ---
const nuevoH3 = document.createElement("h3");
nuevoH3.textContent = "Subtítulo generado";
document.body.insertBefore(nuevoH3, document.querySelector("p"));

// ---------------------------
// --- EJERCICIO 11 ---
const nuevaUL = document.createElement("ul");
for (let i = 1; i <= 5; i++) {
    const li = document.createElement("li");
    li.textContent = `Elemento ${i}`;
    nuevaUL.appendChild(li);
}
document.querySelector("section").appendChild(nuevaUL);

// ---------------------------
// --- EJERCICIO 12 ---
const pParaReemplazar = document.querySelector("p");
const divReemplazo = document.createElement("div");
divReemplazo.textContent = "Párrafo reemplazado";
pParaReemplazar.replaceWith(divReemplazo);

// ---------------------------
// --- EJERCICIO 13 ---
const ultP = document.querySelectorAll("p");
if (ultP.length > 0) {
    ultP[ultP.length - 1].remove();
}

// ---------------------------
// --- EJERCICIO 14 ---
document.getElementById("contenido").innerHTML = "";

// ---------------------------
// --- EJERCICIO 15 ---
const articleClone = document.querySelector("article").cloneNode(true);
document.querySelector("main").appendChild(articleClone);

// ---------------------------
// --- EJERCICIO 16 ---
const primerUl = document.querySelector("ul");
const ultimoLi = primerUl.lastElementChild;
primerUl.insertBefore(ultimoLi, primerUl.firstElementChild);

// ---------------------------
// --- EJERCICIO 17 ---
const contenedorParrafos = document.getElementById("contenedor");
["c", "a", "b"].forEach(txt => {
    const p = document.createElement("p");
    p.textContent = txt;
    contenedorParrafos.appendChild(p);
});

const parrafosOrdenados = Array.from(contenedorParrafos.querySelectorAll("p"))
    .sort((a, b) => a.textContent.localeCompare(b.textContent));

parrafosOrdenados.forEach(p => contenedorParrafos.appendChild(p));

// ---------------------------
// --- EJERCICIO 18 ---
document.querySelectorAll("section").forEach((sec, index) => {
    sec.setAttribute("data-index", index);
});

// ---------------------------
// --- EJERCICIO 19 ---
const divsCantidad = document.querySelectorAll("div").length;
const pResultado = document.createElement("p");
pResultado.textContent = `Hay ${divsCantidad} elementos <div> en el documento`;
document.body.appendChild(pResultado);

// ---------------------------
// --- EJERCICIO 20 ---
const ulDinamico = document.createElement("ul");
for (let i = 1; i <= 5; i++) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = "Nivel interno";
    li.appendChild(span);
    ulDinamico.appendChild(li);
}
document.body.appendChild(ulDinamico);

// ---------------------------
// --- EJERCICIO 21 ---
const contenedor = document.getElementById("contenedor");
for (let i = 1; i <= 3; i++) {
    const p = document.createElement("p");
    p.textContent = `Párrafo generado ${i}`;
    contenedor.appendChild(p);
}
contenedor.children[1].remove();

// ---------------------------
// --- EJERCICIO 22 ---
const sectionTarget = document.getElementById("sec1");

// Crear elementos
const h2Nuevo = document.createElement("h2");
h2Nuevo.textContent = "Título nuevo";

const pNuevo = document.createElement("p");
pNuevo.textContent = "Descripción generada";

const ulNueva = document.createElement("ul");
["Item 1", "Item 2", "Item 3"].forEach(t => {
    const li = document.createElement("li");
    li.textContent = t;
    ulNueva.appendChild(li);
});

// Insertar en section
sectionTarget.appendChild(h2Nuevo);
sectionTarget.appendChild(pNuevo);
sectionTarget.appendChild(ulNueva);

// eliminar h2 original si existe
const h2Viejo = sectionTarget.querySelector("h2");
if (h2Viejo && h2Viejo !== h2Nuevo) h2Viejo.remove();
