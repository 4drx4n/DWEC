// Array con los usuarios (incluye todos los campos del formulario)
const usuarios = [
    { nombre: "Adrian", apellidos: "Aguilar", email: "correo@gmail.com", contraseña: "brugarola22", telefono: "666999857", sexo: "M" },
    { nombre: "Daniel", apellidos: "Rives", email: "correo2@gmail.com", contraseña: "riveraduero", telefono: "888545987", sexo: "M" }
];

// Cuando la página cargue, mostrar los usuarios
window.onload = function () {
    mostrarUsuarios(usuarios);

    // Filtro dinámico
    const buscador = document.querySelector("#busqueda");
    buscador.addEventListener("input", function () {
        const texto = this.value.toLowerCase();
        if (texto.length >= 3) {
            const filtrados = usuarios.filter(usuario =>
                usuario.nombre.toLowerCase().includes(texto) ||
                usuario.apellidos.toLowerCase().includes(texto)
            );
            mostrarUsuarios(filtrados);
        } else {
            mostrarUsuarios(usuarios);
        }
    });
};

// Función para mostrar los usuarios en la tabla
function mostrarUsuarios(lista) {
    const tbody = document.querySelector("#tablaUsuarios tbody");
    tbody.innerHTML = "";

    lista.forEach(usuario => {
        const fila = document.createElement("tr");

        //Se usan las tildes invertidas (` `) para escribir código en varias líneas y no tener que concatenar.
        fila.innerHTML = `
            <td><button class="eliminar" style="background-color:#2e2e2e;color:#dcdcdc;border:1px solid #555;">X</button></td>
            <td>${usuario.nombre}</td>
            <td>${usuario.apellidos}</td>
            <td>${usuario.telefono}</td>
            <td>${usuario.email}</td>
            <td>${usuario.sexo}</td>
        `;

        // Botón eliminar
        fila.querySelector(".eliminar").onclick = () => fila.remove();

        tbody.appendChild(fila);
    });
}
