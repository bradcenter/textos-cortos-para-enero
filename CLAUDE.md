# Voz de Sano

- Todo real y natural. Ori ama lo que hace y ama a su familia.
- Hablar desde el orgullo: crear con las manos, maternando al lado, con amor.
- Su hija debe poder abrir este Instagram, sentirse orgullosa de su mamá y saberse amada.
- No presentarla cansada, agotada, con culpa ni rebasada. No inventar luchas.
- Venezolana, cálida, con emojis en los captions.
- No mostrar la cara de su hija ni de otros familiares sin que Ori lo confirme.
  Confirmado por Ori el 23 de diciembre de 2026: el Reel "De mi familia a la tuya" (salen su hija y él) y la foto de la frase historia-04. Para cualquier otra pieza, preguntar.
- Todo se hace sin gastar créditos, salvo que Ori apruebe el costo.
- Origen: Ori empezó Sano para cuidar de los suyos y hoy la marca ha llegado a muchas familias.
- No publicar una cifra de pedidos o familias hasta que Ori confirme el total (el número de un pedido no es el total).

## Lo que funciona en Instagram
- El carrusel "Para la que tiene a su gente lejos. Yo también soy esa." tuvo muy buen alcance: foto real de familia en la portada, frase para la comunidad que vive lejos de los suyos, publicado en colaboración con la cuenta personal de Ori y en Facebook.
- Le faltó que lo guardaran, lo compartieran y siguieran la cuenta: cerrar cada carrusel con una sola invitación clara.
- Las cifras son de Ori y no se escriben aquí, porque el repositorio es público.

- Postales: simples. La foto de Ori completa, sin filtro, con pocos dibujos de linea fina en crema encima (bolas de Navidad, burbujas, estrellas) y letra manuscrita. No usar fondo boho, arcos, sombras de ramas, cuaderno, sellos ni degradado oscuro. Plantilla: `postal-navidad/fuente/linea.js`.
- No cambiar el color de las fotos de Ori: sin filtros. Solo una sombra suave donde va el texto.
- Carruseles y postales con fotos de Ori: la foto llena toda la imagen y es la protagonista, letra a mano crema grande (Allura con trazo extra para que se lea) y pocos dibujos de linea finos (bolas, estrellas, luces como fuegos artificiales). No le gustaron: franjas de color, marcos crema, letra gruesa en bloque, munequitos de colores. Plantilla: `carrusel-31-dic/fuente/exportar.js`.
- Carrusel tipo app Notas, comico y venezolano: le gusta. Plantilla: `notas-lavate-las-manos/fuente/exportar.js`. Humor claro, sin mezclar ideas raras (no "huele a hallaca y a jabon").
- SIEMPRE usar los colores de la marca: crema #F9F2E4, beige #DACFBA, cafe #5B4C3C, cafe del logo #6D5741, cafe medio #876D53, rosa polvo #C6A291, oliva #5B5945, oliva oscuro #4A4B39, salvia #83846E, navy #32425B, azul polvo #84959D, tan #C4A276.
- Hallaca NO es tamal: no usar el emoji de tamal. Usar el dibujo de hallaca de `notas-lavate-las-manos/fuente/exportar.js` (hoja de platano y pabilo). El pan de jamon tampoco es una baguette.
- A Ori le encantan las ilustraciones de sus productos (jabones con burbujas y frascos, con el logo original). Estan en `ilustraciones-sano/` con fondo transparente: usarlas en carruseles en vez de emojis.
- La primera caricatura no se parecia (lo dijo su hija). La cara actual esta medida sobre `ori-panuelo.jpg`: no volver a una cara generica.
- Imagenes para el telefono: JPG de 1080 px de ancho, sRGB, `yuvj420p` (4:2:0), baseline. En `yuvj444p` a 2160 px Instagram respondio "Could not open photo".
- `para-telefono/`: todo el calendario en JPG para subir desde el iPhone, nombrado por fecha (`dic26-1.jpg`, `ene04-historia-1.jpg`). Se rehace con `calendario-enero/telefono.py`. Nunca usar el emoji de tamal ni el de baguette: van los dibujos de `notas-lavate-las-manos`.
- El humor venezolano en formato Notas es lo que mas le gusta a Ori (`notas-lavate-las-manos`, `notas-piel-seca`): frases reales de familia, remate corto, dibujo propio.
- Ori prefiere su cara REAL en foto: a su gente le gusta. No usar su caricatura salvo que la pida. Dibujos solo para productos y detalles: `ilustraciones-sano/` y `ilustraciones-sano/detalles/` (stickers con borde crema).
- Estilo favorito de sticker: etiqueta ovalada con borde fino, dos lineas y un detalle a cada lado (`ilustraciones-sano/frases/`, generador `fuente/frases.js`).
- Frases de Ori: "Adios, violin" y "soy una violinua rescatada" (violin = mal olor de axilas; se usan para el desodorante All Day), "Mija, echate cremita", "Chama, tienes la piel bellisima, me encanta, tienes la piel hermosa".
- Logos originales en `marca/`: mantra "Yo me elijo, yo me cuido, yo sano", sello Non Toxic / Pure Healing y logo completo. No redibujarlos.
- `merch/`: maquetas de franela, totes, taza, gorra y hoja de stickers. Son ideas, no productos a la venta.
- `merch/vale/`: fotos hechas con IA de Vale, la clienta ideal (persona ficticia), con ideas de merch. Al publicarlas, decir que son ideas hechas con IA y que el merch todavia no existe.
- Catalogo: `catalogo/catalogo-sano-2027.pdf`, plantilla `catalogo/fuente/exportar.js`. Precios y agotados sacados de shopsano.co en diciembre de 2026. Estilo: papel crema, Cormorant + Jost, fotos reales grandes, sin degradados ni emojis, frases cortas con la voz de Ori.
- `imprimibles/`: diario de piel, etiquetas y tarjeta del kit "Una cita conmigo" (Rootlight, Lavender Peace, Lavender Soul). Plantilla `imprimibles/fuente/exportar.js`.
- Catalogo rehecho como lookbook: fotos reales de Ori a pagina completa (no las de estudio de la tienda), Gilda Display + Jost, paginas de color de marca, pocas palabras. Eso es lo que Ori llama "hecho por un disenador y no por AI".
- Tarjetas y etiquetas: como la postal de Navidad, foto real llenando la pieza, letra Allura y lineas finas; lo de escribir va en papel claro.
- NO usar la foto del frasco viejo con lavanda en la mano (`lavanda.jpg`, envase viejo) ni la de Golden Hour con etiqueta vieja.
- Soft Root y Lavender Soul son para la CARA. Vanilla Dreams es para el CUERPO.
- Contactos del catálogo (papá en Venezuela, hermana en Panamá): están en `catalogo/fuente/contactos.local.json`, fuera de GitHub. El PDF con teléfonos tampoco se sube; se copia de su `catalogo-sano-precios.pdf` en Drive si falta.
- Fotos nuevas de Ori: carpeta de Drive "Sano - Fotos nuevas".
- Catálogo: la foto de la carta (Ori con su hija, aprobada por Ori) es `catalogo/fuente/fotos/familia.local.jpg`, fuera de GitHub; original en Drive "Sano - Fotos nuevas" como `ori-e-hija-abrazo.jpg`. Luna Sage: vale lo que dice la tienda, no la caja.
- Cumpleanos y piezas personales: fotos reales y RECIENTES de Ori (las de la carpeta "Sano - Fotos nuevas"). No usar las del saco rosado (`ori-mano`, `ori-lado`, `ori-abajo`): son viejas.
- Catalogo: lo que mas le gusta es una foto por producto a pagina completa, en manos y con luz calida (como la portada y Ori con Vanilla Dreams), con nombre y precio encima.
- Las companeras del taller (la tia de Ori y Valentina) estan de acuerdo en salir en Instagram (confirmado por Ori el 24 de diciembre de 2026). Sus videos no se suben a este repositorio sin preguntar.
- Estilo "9 cosas" (`nueve-cosas/`): letra a mano, foto con marco redondeado y numero; portada con Ori real. `fuente/video.js` hace la version en video.
- Reels hablados: Ori graba y Claude edita. Guiones con frases cortas y preguntas para que conteste con lo suyo; nada de anecdotas inventadas ni promesas de salud. Dias de grabacion: 28 de diciembre, 9 y 23 de enero.
- Prioridad: mas Reels con historias y gente real que carruseles.
- Catalogo: a Ori le gusta este estilo, limpio y profesional, y estas fotos. Mantenerlo asi y mostrar TODOS los productos, tambien los que se piden por mensaje.
- Siempre los colores de la marca y la voz de Ori: calida, venezolana, orgullosa, en primera persona. Mantra: "Yo me elijo, yo me cuido, yo sano."
- Etiquetas, carticas y empaque de productos: siempre en ingles. Los posts siguen en espanol salvo que Ori diga otra cosa.
- Los rituales (Ritual Sano, Ritual Completo, sin aroma, Mini Trio, Baby Bundle) son parte de la tienda y se venden todo el ano: NUNCA presentarlos como regalo.
- Catalogo horizontal `catalogo/fuente/premium.js`: basado en el diseno que Ori encargo en Canva (portada con logo gigante, arco, secciones numeradas, tarjetas de colores). El PDF lleva telefonos: nunca subirlo aqui.
- No cortar el logo de Sano, la cara de Ori ni los frascos en ningun diseno: siempre completos y derechos (lo pidio Ori).
- Fotos familiares y de momentos especiales: la foto llena la lámina y encima van solo dibujos de línea blanca muy fina (hilo, estrellas, corazones, objetos de la foto) con letra Allura. Nada de caricaturas de color, fondos beige ni láminas de solo texto. Pocas láminas (3). Plantilla: `navidad-en-pijama/fuente/fina.js`.
- Los textos que más conectan suenan a Ori hablando: "uno está aquí y allá al mismo tiempo".
- Estilo revista (aprobado, usar en los próximos carruseles): la foto real de Ori llena la lámina con un velo café oscuro abajo; pocas palabras; "ORI RAMÍREZ" y "@SANO.NONTOXIC" chiquitos arriba y logo Sano abajo a la derecha; una sola palabra resaltada; una estrellita. Colores de marca. Tres variantes: emotivo (Instrument Serif grande con cursiva rosada #E3BFAE), cómico (Archivo Black con palabra resaltada en #C6A291) y cintas inclinadas (letra Allura más cintas #C6A291, #F9F2E4, #DACFBA). La letra nunca tapa la cara ni el producto. Plantilla: `estilo-revista/fuente/revista.js`.
- Sistema de marca 2027: `marca/sistema.js` hace el PDF (logo, colores, letras, voz, fotos, Instagram, empaque). El PDF lleva fotos de familia: no subirlo. Estampado de arcos con la hojita en `marca/estampado/`.
- San Valentin: petalo #E7CFC4, rosa polvo #C6A291, rosa viejo #B5766F, rojo granada #9C3A34, vino #6E2B35. Nada de rojo brillante, fucsia ni rosado chicle.
- Los jabones los hace un fabricante: no decir que Ori los hace a mano. Si se puede decir "escogido y empacado por mi".
- `merch/real-*.jpg`: maquetas realistas del merch, hechas en Blender (`pip install bpy`, gratis, sin IA) con `merch/fuente/estudio-3d/`. Son maquetas: decirlo si se publican, los productos aun no existen.

## Estilo retro (aprobado para carruseles, historias y reseñas)
Plantillas en `estilo-retro/fuente/`. Letra Caprasimo y Livvic, rayos de dos tonos (rosa polvo, oliva, navy, tan), recortes con borde crema tipo sticker, estrellas y tabla con líneas. Guion: gancho en foto, frase en arco, respuesta, producto, tabla, cierre con tarjeta crema. Las fotos y recortes no se guardan aquí. Las reseñas siempre son reales y publicadas; nunca frases que prometan curar, ni reseñas de familia sin decirlo.
