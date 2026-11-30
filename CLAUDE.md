# Entremasas Grill Urbano: web promocional

Propuesta de sitio web para el restaurant Entremasas (Av. Central 75, Reñaca, Viña del Mar), preparada por María Jesús Riquelme para presentársela al local. Todo el texto visible va en español de Chile.

## Stack
- HTML + CSS + JavaScript puro, sin frameworks ni build. Se publica en GitHub Pages (rama `main`, raíz).
- `index.html`: one-page con hero, marquesina, favoritos, carta, nosotros, ambiente, promos, delivery, opiniones, ubicación y footer.
- `css/styles.css`: tema "grill urbano oscuro y elegante". Variables: carbón `#0F0E0C`, latón `#C6A26B` (`--ember`), champaña `#E2CDA2` (`--amber`), marfil `#F4EFE6` (texto). Tipografías Big Shoulders Display (titulares), Manrope (texto), Bodoni Moda (la palabra "entremasas" en la portada y el pie, recta, peso 600, `--f-brand`) e Instrument Serif itálica (citas). María Jesús no quiere cursiva en "entremasas".
- `js/menu-data.js`: la carta completa (`window.MENU`). Es la única fuente de precios, salvo los 6 favoritos, que están escritos a mano en `index.html`.
- `js/main.js`: el objeto `CONFIG` (teléfono, WhatsApp, links), el render de la carta, el buscador, las pestañas, el menú móvil y las animaciones de aparición.
- `assets/img/`: fotos reales del local (vienen del Instagram @entremasas_grill_urbano).

## Reglas
- No inventar datos del local (precios, horarios, números). Si falta algo, dejarlo anotado en el README, en "Pendiente de confirmar".
- Mantener la accesibilidad: un solo H1, foco visible, `alt` en español, respetar `prefers-reduced-motion`.
- Las fotos deben pasar por `assets/img/` optimizadas: JPG de ~1200 px para escritorio y ~640 px para móvil, con `srcset`.
- Debe funcionar abriendo `index.html` directo y en GitHub Pages (solo rutas relativas).

## Fotos
Todas las fotos del sitio (hero, favoritos, Nosotros y Ambiente) son reales, tomadas del Instagram @entremasas_grill_urbano. No quedan fotos de stock. Cada favorito fue verificado visualmente contra `js/menu-data.js` para usar su nombre y precio reales (no se inventó ningún dato):
- Empanadas → `entremasas-fav-empanadas.jpg` (camarón y queso), desde $3.900
- Lomo vetado con papas chauchas → `entremasas-fav-lomo-vetado.jpg`, $17.900
- Risotto de filete → `entremasas-fav-risotto-filete.jpg`, $16.100
- Mango o maracuyá sour → `entremasas-fav-sour.jpg`, $6.400
- Ensalada de salmón ahumado → `entremasas-fav-ensalada-salmon.jpg`, $12.800
- Ostión y camarones tres quesos → `entremasas-fav-ostion-camarones.jpg`, $4.800

Se descartaron a propósito dos fotos del lote de Instagram por mostrar personas (una mano sosteniendo una empanada con un rostro de fondo, y otra mano sosteniendo una empanada mordida): no se usaron en ninguna parte del sitio, tal como pidió María Jesús ("sin personas"). También se recortó el texto promocional ("Tabla Mar y Tierra...") de la foto usada en el collage de Nosotros.

## Portada (hero)
- La portada usa `terraza.jpg` (salón y terraza, 1088×940) en todas las pantallas. María Jesús no quiso platos de comida en la portada.
- Por eso el collage de Nosotros usa `entremasas-hero.jpg` (lomo, vertical) en el recuadro grande, y la tarjeta "Parrilla" de Ambiente usa `entremasas-amb-parrilla.jpg`.
- No usar una foto vertical como portada de escritorio: se estira al doble y se ve pixelada.

## Pendiente
1. Confirmar con el local: si el WhatsApp +56 9 5091 8184 recibe reservas, el teléfono fijo y el horario de invierno.
3. No hay concurso ni "Entremasas Store": se eliminaron la promo "Gana una tabla y 2 tragos" y la tarjeta "Entremasas Store (próximamente)" porque no existen en la página real del local. No volver a agregarlas. La sección de promos queda solo con "Desayunos u onces".
2. Si el local prefiere otras fotos o quiere ajustar qué plato va en cada favorito, reemplazar el archivo en `assets/img/` (mismo nombre o actualizando la ruta en `index.html`) y su versión `-640.jpg`.
