const Contenedor = document.querySelector("#nav");

const xhr = new XMLHttpRequest();
xhr.open("GET", "./nav.html", true);

xhr.onload = function () {
	if (xhr.status === 200) {
		Contenedor.innerHTML = xhr.responseText;

		const ActualPage = window.location.pathname.split("/").pop();
		const Urls = Contenedor.querySelectorAll("a");

		for (let i = 0; i < Urls.length; i++) {
			if (Urls[i].getAttribute("href") === ActualPage) {
				Urls[i].classList.add("bg-green-400");
			}
		}
	}
};

xhr.send();
