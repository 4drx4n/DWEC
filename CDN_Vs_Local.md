# CDN vs Recursos Locales

## ¿Qué es una CDN?

Una CDN (Content Delivery Network) es una red de servidores distribuidos por diferentes partes del mundo que se encargan de servir archivos estáticos (CSS, JavaScript, imágenes, etc.) desde el servidor más cercano al usuario.

Esto permite que los recursos se carguen más rápido y que el servidor principal tenga menos carga.

---

## Ventajas de usar una CDN

- **Mayor velocidad de carga global**: al estar los archivos replicados en diferentes servidores, el usuario los descarga desde el más cercano a su ubicación.
- **Menor carga en nuestro servidor**: los archivos no se sirven desde nuestro hosting, sino desde la red de la CDN.
- **Alta disponibilidad**: si un servidor falla, la CDN puede redirigir la petición a otro nodo.
- **Posible mejora en SEO**: una web que carga más rápido suele posicionar mejor.
- **Aprovechamiento de caché del navegador**: si el usuario ya ha visitado otra web que usa la misma CDN y versión de la librería, puede que ya la tenga almacenada en caché.

---

## Desventajas de usar una CDN

- **Dependencia externa**: si la CDN deja de funcionar, nuestros recursos podrían no cargarse.
- **Menor control**: dependemos de que la versión externa no cambie o sea eliminada.
- **Necesidad de conexión a internet**: si trabajamos sin conexión, los recursos no estarán disponibles.

---

## Ventajas de usar recursos locales

- **Control total del proyecto**: todos los archivos están dentro de nuestra carpeta.
- **No dependemos de terceros**: aunque una CDN tenga problemas, nuestra web seguirá funcionando.
- **Ideal para entornos educativos o de desarrollo offline**.

---

## Desventajas de usar recursos locales

- **Mayor peso en el proyecto**: debemos incluir todos los archivos manualmente.
- **Sin red global de distribución**: si el servidor está lejos del usuario, la carga puede ser más lenta.
- **Más mantenimiento**: debemos actualizar las librerías manualmente cuando haya nuevas versiones.