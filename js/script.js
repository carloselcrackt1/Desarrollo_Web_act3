const miTablaBtn = document.getElementById("btnTable");
const miFormBtn = document.getElementById("btnForm");
const miTabla = document.getElementById("tabla");
const miFormulario = document.getElementById("formulario");

miTablaBtn.addEventListener("click", function () {
    miTabla.classList.remove("hidden");      // muestra tabla
    miFormulario.classList.add("hidden");    // oculta formulario
});

miFormBtn.addEventListener("click", function () {
    miFormulario.classList.remove("hidden"); // muestra formulario
    miTabla.classList.add("hidden");         // oculta tabla
});


// scripts para tomar los datos

const form = document.querySelector("form");
const tablaDatos = document.getElementById("tablaDatos").querySelector("tbody");

form.addEventListener("submit", function(e) {
    e.preventDefault(); 
    const nombre = document.getElementById("nombre").value;
    const poder = document.getElementById("poder").value;
    const fecha = document.getElementById("fecha").value;
    const pais = document.getElementById("pais").options[document.getElementById("pais").selectedIndex].text;
    const genero = document.querySelector("input[name='genero']:checked")?.value || "";

    const nuevaFila = document.createElement("tr");
    const datos = [nombre, poder, fecha, pais, genero];
    
    datos.forEach(dato => {
        const td = document.createElement("td");
        td.textContent = dato;
        nuevaFila.appendChild(td);
    });

    tablaDatos.appendChild(nuevaFila);

    form.reset();
});




