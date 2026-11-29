# Entremasas Grill Urbano: web promocional

Propuesta de sitio web para el restaurant Entremasas (Av. Central 75, Reñaca, Viña del Mar), preparada por María Jesús Riquelme para presentársela al local. Todo el texto visible va en español de Chile.

## Stack
- HTML + CSS + JavaScript puro, sin frameworks ni build. Se publica en GitHub Pages (rama `main`, raíz).
- `index.html`: one-page con hero, marquesina, favoritos, carta, nosotros, ambiente, promos, delivery, opiniones, ubicación y footer.
- `css/styles.css`: tema "grill urbano oscuro". Variables: carbón `#0E0D0C`, brasa `#E8662A`, ámbar `#F2A541`. Tipografías Big Shoulders Display, Manrope e Instrument Serif.
- `js/menu-data.js`: la carta completa (`window.MENU`). Es la única fuente de precios, salvo los 6 favoritos, que están escritos a mano en `index.html`.
- `js/main.js`: el objeto `CONFIG` (teléfono, WhatsApp, links), el render de la carta, el buscador, las pestañas, el menú móvil y las animaciones de aparición.
- `assets/img/`: fotos reales del local (vienen del Instagram @entremasas_grill_urbano).

## Reglas
- No inventar datos del local (precios, horarios, números). Si falta algo, dejarlo anotado en el README, en "Pendiente de confirmar".
- Mantener la accesibilidad: un solo H1, foco visible, `alt` en español, respetar `prefers-reduced-motion`.
- Las fotos deben pasar por `assets/img/` optimizadas: JPG de ~1200 px para escritorio y ~640 px para móvil, con `srcset`.
- Debe funcionar abriendo `index.html` directo y en GitHub Pages (solo rutas relativas).

## Pendiente
1. Reemplazar las fotos de Unsplash por las reales de Instagram. La terraza ya está. Faltan el hero, los 6 favoritos, el collage de Nosotros (barra y empanadas) y la galería Ambiente.
2. Que los favoritos calcen con las fotos reales: empanadas fritas de camarón, machas a la parmesana, lomo vetado con papas chauchas, filete sobre pastelera de choclo, frutilla sour, tarta de nuez.
3. Confirmar con el local: si el WhatsApp +56 9 5091 8184 recibe reservas, el teléfono fijo, el horario de invierno, las bases del concurso y "Entremasas Store".
