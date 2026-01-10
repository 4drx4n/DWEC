// Array con los usuarios
const usuarios = [
  {
    id: 1,
    nombre: "Adrian",
    apellidos: "Aguilar",
    email: "correo@gmail.com",
    contraseña: "brugarola22",
    telefono: "666999857",
    sexo: "M",
  },
  {
    id: 2,
    nombre: "Daniel",
    apellidos: "Rives",
    email: "correo2@gmail.com",
    contraseña: "riveraduero",
    telefono: "888545987",
    sexo: "M",
  },
];

window.onload = function () {
  filtrarYMostrar();

  // Filtro
  const buscador = document.querySelector("#busqueda");
  buscador.addEventListener("input", filtrarYMostrar);
};

function filtrarYMostrar() {
  const buscador = document.querySelector("#busqueda");
  const texto = (buscador?.value || "").toLowerCase();

  if (texto.length >= 3) {
    const filtrados = usuarios.filter(
      (u) =>
        u.nombre.toLowerCase().includes(texto) ||
        u.apellidos.toLowerCase().includes(texto)
    );
    mostrarUsuarios(filtrados);
  } else {
    mostrarUsuarios(usuarios);
  }
}

function mostrarUsuarios(lista) {
  const tbody = document.querySelector("#tablaUsuarios tbody");
  tbody.innerHTML = "";

  lista.forEach((usuario) => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>
        <button class="eliminar" style="background-color:#2e2e2e;color:#dcdcdc;border:1px solid #555;">X</button>
      </td>
      <td>${usuario.nombre}</td>
      <td>${usuario.apellidos}</td>
      <td>${usuario.telefono}</td>
      <td>${usuario.email}</td>
      <td>${usuario.sexo}</td>
    `;

    // Eliminar del array
    fila.querySelector(".eliminar").addEventListener("click", () => {
      const index = usuarios.findIndex((u) => u.id === usuario.id);
      if (index !== -1) usuarios.splice(index, 1);
      filtrarYMostrar();
    });

    tbody.appendChild(fila);
  });
}
