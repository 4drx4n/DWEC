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

let usuarioEditar = null;

function crearFormularioEdicion() {
	// Si ya existe, no lo creamos de nuevo
	if (document.querySelector("#editorUsuario")) return;

	const tabla = document.querySelector("#tablaUsuarios");
	if (!tabla) return; // por si este script se carga en otra página

	const contenedor = document.createElement("div");
	contenedor.id = "editorUsuario";
	contenedor.className =
		"mx-auto mt-6 mb-4 w-fit p-4 border border-gray-300 bg-white";
	contenedor.style.display = "none";

	contenedor.innerHTML = `
		<h2 class="text-2xl mb-3">Modificar usuario</h2>
		<form id="formEditarUsuario" class="flex flex-col gap-2 items-start">
			<label class="w-full">
				<span class="block">Nombre</span>
				<input id="editNombre" type="text" class="w-full border px-2 py-1" required />
			</label>
			<label class="w-full">
				<span class="block">Apellidos</span>
				<input id="editApellidos" type="text" class="w-full border px-2 py-1" required />
			</label>
			<label class="w-full">
				<span class="block">Teléfono</span>
				<input id="editTelefono" type="tel" class="w-full border px-2 py-1" required />
			</label>
			<label class="w-full">
				<span class="block">Email</span>
				<input id="editEmail" type="email" class="w-full border px-2 py-1" required />
			</label>
			<label class="w-full">
				<span class="block">Contraseña</span>
				<input id="editPassword" type="password" class="w-full border px-2 py-1" required />
			</label>
			<label class="w-full">
				<span class="block">Sexo</span>
				<select id="editSexo" class="w-full border px-2 py-1" required>
					<option value="">Selecciona…</option>
					<option value="M">M</option>
					<option value="F">F</option>
					<option value="O">O</option>
				</select>
			</label>

			<div class="flex gap-2 mt-2">
				<button type="submit" style="background-color:#2e2e2e;color:#dcdcdc;border:1px solid #555; padding: 4px 10px;">Guardar</button>
				<button id="btnCancelarEdicion" type="button" style="background-color:#ffffff;color:#2e2e2e;border:1px solid #555; padding: 4px 10px;">Cancelar</button>
			</div>
		</form>
	`;

	// Insertar editor justo encima de la tabla
	tabla.parentNode.insertBefore(contenedor, tabla);

	// Handlers
	contenedor
		.querySelector("#formEditarUsuario")
		.addEventListener("submit", guardarEdicion);

	contenedor
		.querySelector("#btnCancelarEdicion")
		.addEventListener("click", ocultarEditor);
}

function mostrarEditor(usuario) {
	usuarioEditar = usuario.id;

	const contenedor = document.querySelector("#editorUsuario");
	if (!contenedor) return;

	contenedor.querySelector("#editNombre").value = usuario.nombre ?? "";
	contenedor.querySelector("#editApellidos").value = usuario.apellidos ?? "";
	contenedor.querySelector("#editTelefono").value = usuario.telefono ?? "";
	contenedor.querySelector("#editEmail").value = usuario.email ?? "";
	contenedor.querySelector("#editPassword").value = usuario.contraseña ?? "";
	contenedor.querySelector("#editSexo").value = usuario.sexo ?? "";

	contenedor.style.display = "block";
}

function ocultarEditor() {
	usuarioEditar = null;
	const contenedor = document.querySelector("#editorUsuario");
	if (!contenedor) return;
	contenedor.style.display = "none";
}

function guardarEdicion(ed) {
	ed.preventDefault();

	const contenedor = document.querySelector("#editorUsuario");
	if (!contenedor) return;

	// Leer valores
	const nombre = contenedor.querySelector("#editNombre").value.trim();
	const apellidos = contenedor.querySelector("#editApellidos").value.trim();
	const telefono = contenedor.querySelector("#editTelefono").value.trim();
	const email = contenedor.querySelector("#editEmail").value.trim();
	const contrasena = contenedor.querySelector("#editPassword").value;
	const sexo = contenedor.querySelector("#editSexo").value;

	// Encontrar usuario y actualizar objeto en JS
	const usuario = usuarios.find((u) => u.id === usuarioEditar);
	if (!usuario) {
		ocultarEditor();
		filtrarYMostrar();
		return;
	}

	usuario.nombre = nombre;
	usuario.apellidos = apellidos;
	usuario.telefono = telefono;
	usuario.email = email;
	usuario.contraseña = contrasena;
	usuario.sexo = sexo;

	// Refrescar tabla y cerrar editor
	ocultarEditor();
	filtrarYMostrar();
}

window.onload = function () {
	crearFormularioEdicion();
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
      <td class="border border-black px-2 py-1">${usuario.nombre}</td>
      <td class="border border-black px-2 py-1">${usuario.apellidos}</td>
      <td class="border border-black px-2 py-1">${usuario.telefono}</td>
      <td class="border border-black px-2 py-1">${usuario.email}</td>
      <td class="border border-black px-2 py-1">${usuario.sexo}</td>
      <td class="border border-black px-2 py-1">
        <button class="eliminar" style="background-color:#2e2e2e;color:#dcdcdc;border:1px solid #555;">Eliminar</button>
        <button class="modificar" style="background-color:#2e2e2e;color:#dcdcdc;border:1px solid #555;">Modificar</button>
      </td>
    `;

		// Eliminar del array
		fila.querySelector(".eliminar").addEventListener("click", () => {
			const index = usuarios.findIndex((u) => u.id === usuario.id);
			if (index !== -1) usuarios.splice(index, 1);

			// Si se elimina el usuario que estás editando, se cierra el "editor"
			if (usuarioEditar === usuario.id) {
				ocultarEditor();
			}

			filtrarYMostrar();
		});

		// Editor
		fila.querySelector(".modificar").addEventListener("click", () => {
			mostrarEditor(usuario);
		});

		tbody.appendChild(fila);
	});
}
