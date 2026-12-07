# LABRULES

Landing comercial en Astro para el sistema de reservas de laboratorios de FINAL‑TIC. La página se genera como HTML estático y enlaza con la aplicación ya desplegada.

## Abrir en local

Con Node.js 22.23.4 o superior, ejecutar desde la raíz del repositorio.

```powershell
npm --prefix landing ci
npm --prefix landing run dev
```

Astro muestra la URL de desarrollo en la terminal. `npm --prefix landing run build` genera la versión publicable en `landing/dist`.

## Lectura de la referencia

El MP4 contiene 1 592 fotogramas a 1920 × 1032 y dura unos 44 segundos. El registro conserva la marca temporal de cada fotograma y la diferencia media de luminosidad respecto al anterior, calculada dentro del área de la página con la barra del navegador excluida. La métrica ayuda a localizar cambios visuales. Los intervalos del cuadro son aproximados y se interpretaron al revisar las secuencias. [Registro de fotogramas](analisis-fotogramas.csv).

La revisión del scroll midió 208 fotogramas entre 9,8 y 15,6 s. El techo pasa de la fila 170 en el fotograma 374 (10,294 s) a la fila 16 en el fotograma 435 (11,988 s), sobre un recorte de 640 × 294. El registro indica la fase visual y deja vacía la posición cuando el techo pierde visibilidad o el seguimiento no alcanza una correlación de 0,9. [Mediciones de la transición](analisis-scroll.csv).

| Tramo | Referencia | Aplicación en LABRULES |
| --- | --- | --- |
| 0–11 s | Portada arquitectónica, acción principal y navegación | Titular y acceso centrados sobre el cielo y el edificio del referente, con textos y destinos de LABRULES |
| 11–18 s | Ascenso del edificio, contorno de marca, máscara y fundido al blanco | La portada se fija al viewport. Sus capas responden al scroll y relevan el titular por el rótulo «LABRULES». Sigue la apertura del bloque editorial y el vídeo |
| 18–22 s | Recortes en secuencia y explicación por pasos | Cuatro recortes presentan el mundo de los laboratorios. Tres pasos explican cómo registrar, validar y publicar |
| 22–26 s | Historia editorial y carrusel de reseñas | Bloque para editores y revisores, seguido por un carrusel con el horario vigente, el conflicto de Redes y la corrección publicada |
| 26–35 s | Cambio de tema, servicios interactivos y tarjetas con fotografías | Planifica, Valida y Publica muestran una foto al recibir foco o al pasar el cursor. Tres tarjetas llevan al calendario, al catálogo y al historial |
| 35–40 s | Artículos y recursos | Arquitectura, pruebas y evidencia del despliegue |
| 40–44 s | Cierre fotográfico, llamada a la acción y marca grande | Acceso a la demo, enlaces y cierre con la marca LABRULES |

Instrument Sans se usa en la portada y el resto de la página. Lora se usa en el carrusel del caso, siguiendo la referencia. Las capas de cielo, nube y niebla y el vídeo editorial se guardan localmente en `public/media/referencia/`. La fachada del hero y de la máscara LABRULES usan la misma recreación frontal de la UTP, generada con ImageGen a partir de una foto aérea y guardada como WebP transparente en `public/media/utp-fachada.webp`. Las fotografías de laboratorio de los demás bloques se generaron para el proyecto. [FIND Real Estate](https://www.findrealestate.com/) · [Caso de Redes](../tests/fixtures/conflicto-redes-v1.json).

GSAP coordina la entrada del edificio, las nubes, la navegación, cada palabra del titular y la llamada a la acción. La animación de scroll usa la sección de 500 alturas de viewport en escritorio y 350 en móvil del referente. Sobre el recorrido normalizado de 0 a 1, el titular sale entre 0 y 0,20, el contorno se dibuja entre 0,10 y 0,40 y la imagen entra en la máscara entre 0,30 y 0,40. El edificio termina con una escala de 1,30 y una traslación de −40 % sobre su altura. ScrollTrigger sincroniza la portada con una interpolación de 0,1 s, los recortes de la galería con 3 s y la escala de la foto de cierre con 1,5 s.

Las líneas editoriales se despejan de derecha a izquierda. El vídeo y las imágenes de recursos se abren de izquierda a derecha. Lenis sincroniza el desplazamiento con el reloj de GSAP y mantiene el desplazamiento táctil nativo. Con movimiento reducido o sin JavaScript se muestra la composición estática. El vídeo se puede pausar y se detiene al salir de la vista.
