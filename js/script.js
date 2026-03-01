
let usuarioEditar = null;
let listaUsuarios = [];

document.addEventListener("DOMContentLoaded", () => {

  const tabla = document.querySelector("#tablaUsuarios");
  const buscador = document.querySelector("#busqueda");
  const form = document.querySelector("#createForm");

  if (tabla) {
    crearFormularioEdicion();
    mostrarUsuarios();
  }

  if (buscador) {
    buscador.addEventListener("input", filtrar);
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const confirmacion = await Swal.fire({
        title: "¿Crear usuario?",
        text: "Se registrará un nuevo usuario en la base de datos.",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Sí, crear",
        cancelButtonText: "Cancelar"
      });

      if (!confirmacion.isConfirmed) return;

      const formData = new FormData(form);

      try {
        const res = await fetch("ws/createUser2.php", {
          method: "POST",
          body: formData
        });

        const resp = await res.json();

        if (resp.success) {
          await Swal.fire({
            icon: "success",
            title: "Usuario creado",
            text: resp.message
          });

          window.location.href = "tabla.html";
        } else {
          await Swal.fire({
            icon: "error",
            title: "Error",
            text: resp.message
          });
        }

      } catch (error) {
        await Swal.fire({
          icon: "error",
          title: "Error servidor",
          text: "No se pudo conectar"
        });
      }
    });
  }

});

async function mostrarUsuarios(listaFiltrada = null) {
  const tbody = document.querySelector("#tablaUsuarios tbody");

  if (!listaFiltrada) {
    listaUsuarios = await getAllUser();
    listaFiltrada = listaUsuarios;
  }

  tbody.innerHTML = "";

  listaFiltrada.forEach(usuario => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
    <td class="border border-black p-2">${usuario.nombre}</td>
    <td class="border border-black p-2">${usuario.apellidos}</td>
    <td class="border border-black p-2">${usuario.telefono}</td>
    <td class="border border-black p-2">${usuario.email}</td>
    <td class="border border-black p-2">${usuario.fecha_nacimiento}</td>
    <td class="border border-black p-2">${usuario.sexo}</td>
    <td class="border border-black p-2">
    <div class="flex gap-2 justify-center">
      <button class="bg-red-600 text-white px-2 eliminar">Eliminar</button>
      <button class="bg-blue-600 text-white px-2 editar">Editar</button>
    </div>
</td>
`;

    fila.querySelector(".eliminar").onclick = async () => {
      const confirmacion = await Swal.fire({
        title: "¿Eliminar usuario?",
        text: `Se eliminará a ${usuario.nombre} ${usuario.apellidos ?? ""}`.trim(),
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
      });

      if (!confirmacion.isConfirmed) return;

      try {
        const url = `ws/deleteUser.php?id=${usuario.id}`;
        const res = await fetch(url);
        const raw = await res.text();

        let resp;
        try {
          resp = JSON.parse(raw);
        } catch {
          console.error("Respuesta NO JSON:", raw);
          await Swal.fire("Error", "El servidor no devolvió JSON. Mira consola.", "error");
          return;
        }

        if (resp.success) {
          await Swal.fire("Eliminado", resp.message ?? "Usuario eliminado", "success");
          await mostrarUsuarios();
        } else {
          await Swal.fire("Error", resp.message ?? "No se pudo eliminar", "error");
        }

      } catch (e) {
        console.error(e);
        await Swal.fire("Error", "Fallo de red o servidor", "error");
      }
    };

    fila.querySelector(".editar").onclick = () => {
      mostrarEditor(usuario);
    };

    tbody.appendChild(fila);
  });
}

function filtrar() {
  const texto = document.querySelector("#busqueda").value.toLowerCase();

  if (texto.length >= 3) {
    const filtrados = listaUsuarios.filter(u =>
      u.nombre.toLowerCase().includes(texto) ||
      u.apellidos.toLowerCase().includes(texto)
    );
    mostrarUsuarios(filtrados);
  } else {
    mostrarUsuarios(listaUsuarios);
  }
}

function crearFormularioEdicion() {
  if (document.querySelector("#editorUsuario")) return;

  const cont = document.createElement("div");
  cont.id = "editorUsuario";
  cont.className = "bg-white p-4 w-96 mx-auto mt-6 shadow hidden";

  cont.innerHTML = `
  <h2 class="text-xl mb-2">Editar usuario</h2>
  <form id="editForm" method="POST">
  <label>Nombre</label>
  <input id="editNombre" name="nombre" class="border w-full mb-1 p-1">
  <label>Apellidos</label>
  <input id="editApellidos" name="apellidos" class="border w-full mb-1 p-1">
  <label>Teléfono</label>
  <input id="editTelefono" name="telefono" class="border w-full mb-1 p-1">
  <label>Email</label>
  <input id="editEmail" name="email" class="border w-full mb-1 p-1">
  <label>Password</label>
  <input id="editPass" name="password" class="border w-full mb-1 p-1">
  <label>Fecha nacimiento</label>
  <input type=date id="editBirthday" name="fecha_nacimiento" class="border w-full mb-2 p-1">
  <label>Sexo</label>
  <select id="editSexo" name="sexo" class="border w-full mb-2 p-1">
  <option>M</option>
  <option>F</option>
  <option>O</option>
  </select>
  <div class="flex gap-2">
  <button type="submit" class="bg-green-600 text-white px-3">Guardar</button>
  <button type="button" id="cancelarEdit" class="bg-gray-400 px-3">Cancelar</button>
  </div>
  
  </form>`

  document.body.appendChild(cont);

  document.querySelector("#editForm").addEventListener("submit", guardarEdicion);
  document.querySelector("#cancelarEdit").onclick = () => {
    cont.classList.add("hidden");
  };
}

function mostrarEditor(usuario) {
  usuarioEditar = usuario.id;
  const cont = document.querySelector("#editorUsuario");

  cont.classList.remove("hidden");

  document.querySelector("#editNombre").value = usuario.nombre;
  document.querySelector("#editApellidos").value = usuario.apellidos;
  document.querySelector("#editTelefono").value = usuario.telefono;
  document.querySelector("#editEmail").value = usuario.email;
  document.querySelector("#editPass").value = usuario.password;
  document.querySelector("#editBirthday").value = usuario.fecha_nacimiento;
  document.querySelector("#editSexo").value = usuario.sexo;
}

async function guardarEdicion(e) {
  e.preventDefault();

  if (usuarioEditar === null) return;

  const confirmacion = await Swal.fire({
    title: "¿Actualizar usuario?",
    text: "Se modificarán los datos del usuario.",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Sí, actualizar",
    cancelButtonText: "Cancelar"
  });

  if (!confirmacion.isConfirmed) return;

  const form = document.querySelector("#editForm");
  const formData = new FormData(form);

  try {
    const res = await fetch(
      `ws/updateUser.php?id=${usuarioEditar}`,
      {
        method: "POST",
        body: formData
      }
    );
    const resp = await res.json();

    if (resp.success) {

      await Swal.fire({
        icon: "success",
        title: "Usuario actualizado",
        text: resp.message,
        timer: 1500,
        showConfirmButton: false
      });

      document.querySelector("#editorUsuario").classList.add("hidden");
      await mostrarUsuarios();

    } else {

      await Swal.fire({
        icon: "error",
        title: "Error",
        text: resp.message
      });

    }

  } catch (error) {
    console.error("Error al actualizar:", error);
  }
}

async function getAllUser() {
  try {
    const res = await fetch("ws/getUser.php");
    const resp = await res.json();

    if (!resp.success) {
      return [];
    }

    return resp.data ?? [];

  } catch (error) {
    await Swal.fire({
      icon: "error",
      title: "Error de conexión",
      text: "No se pudo cargar la tabla"
    });
    return [];
  }
}