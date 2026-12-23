# textos-cortos-para-enero

Contenido de enero para Sano (@sano.nontoxic).

## Carrusel 1: "Este enero no tienes que cambiar"

En `carrusel-enero/`: cinco láminas animadas (`lamina-1.mp4` a `lamina-5.mp4`, 1080x1350, 6 segundos, sin sonido) para subir en orden como un solo carrusel. `vista-previa-completa.mp4` es solo para verlas de corrido.

Texto del post:

> Este enero no tienes que cambiar. Solo vuelve a ti, un día a la vez. 🌿
> Empieza con algo simple, hecho a mano y con ingredientes naturales.
> Yo me elijo, yo me cuido, yo sano.
> ¿Cuál es tu momento de pausa del día? Te leo.

### Volver a exportar

Los textos y animaciones están en `carrusel-enero/fuente/laminas.html`. Requiere Node con Playwright, ffmpeg y la fuente Inter instalada:

    node carrusel-enero/fuente/exportar.js

Los títulos usan Cormorant Garamond como reemplazo de Ivyora Text.

## Frases

En `frases/`: doce imágenes (1080x1350) para los días sin contenido (`frase-`) y diez más directas, pensadas para compartir (`viral-`). Se editan y exportan con `node frases/fuente/frases.js`.

## Corto 1: "Yo me elijo" (guion, sin generar)

Vertical, unos 14 segundos, voz femenina en español:

> Este enero no tienes que cambiar. Solo vuelve a ti un día a la vez. Empieza con algo simple, hecho a mano. Un momento tranquilo para cuidar tu piel. Yo me elijo, yo me cuido, yo sano.

## Ideas siguientes

- La rutina simple: jabón, crema y sérum
- Hecho a mano: texturas e ingredientes
- La noche: un momento de calma antes de dormir
