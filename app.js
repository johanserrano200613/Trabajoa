class Estudiante {
  constructor(nombre, edad, nota) {
    this.nombre = nombre;
    this.edad   = edad;
    this.nota   = nota;
  }
  obtenerInfo() {
    return `${this.nombre} | Edad: ${this.edad} | Nota: ${this.nota}`;
  }
}
const estudiantes = [];
function agregar() {
  const nombre = document.getElementById("inp-nombre").value;
  const edad   = document.getElementById("inp-edad").value;
  const nota   = document.getElementById("inp-nota").value;
  if (!nombre || !edad || !nota) {
    document.getElementById("mensaje").textContent = "Completa todos los campos.";
    return;
  }
  const estudiante = new Estudiante(nombre, Number(edad), Number(nota));
  estudiantes.push(estudiante);
  document.getElementById("mensaje").textContent = `${nombre} agregado. Total: ${estudiantes.length}`;
  document.getElementById("inp-nombre").value = "";
  document.getElementById("inp-edad").value   = "";
  document.getElementById("inp-nota").value   = "";
  mostrarLista();
}

function eliminar(index) {
  estudiantes.splice(index, 1);
  mostrarLista();
}
function mostrarLista() {
  const lista = document.getElementById("lista");
  lista.innerHTML = ""; 
  estudiantes.forEach(function(est, index) {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${est.obtenerInfo()}</span>
      <button class="btn-eliminar" onclick="eliminar(${index})">Eliminar</button>
    `;
    lista.appendChild(li);
  });
}
