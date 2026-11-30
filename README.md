# Entremasas Grill Urbano · Sitio web (propuesta)

Sitio estático de una sola página para **Entremasas Grill Urbano** (Av. Central 75, Reñaca, Viña del Mar). HTML + CSS + JavaScript puro, sin frameworks ni proceso de build. Funciona abriendo `index.html` directo en el navegador y también en GitHub Pages.

## Estructura

```
entremasas-web/
├── index.html          Estructura, SEO y contenido de todas las secciones
├── css/styles.css      Estilos (variables de color y tipografía al inicio)
├── js/
│   ├── menu-data.js    La carta completa (precios, descripciones, etiquetas)
│   └── main.js         CONFIG, carta interactiva, menú móvil, animaciones
├── assets/
│   ├── favicon.svg     Logo en formato favicon
│   └── img/            (opcional) fotos propias del local
├── .nojekyll           Evita que GitHub Pages procese el sitio con Jekyll
└── README.md
```

## Cómo actualizar precios o platos

Edita solo `js/menu-data.js`. Estructura: categoría → grupos → ítems `{ n, d, p, tag }`.

- `n`: nombre. `d`: descripción (puede ir vacía). `tag`: etiqueta opcional (por ejemplo "Favorito").
- `p`: precio en número (`4100`) o con dos tamaños `[normal, XL]` (`[5900, 7900]`). El sitio los muestra como `$4.100` y `$5.900 · XL $7.900`.

Los precios de la sección "Favoritos de la casa" están escritos en `index.html`; si cambian en la carta, actualízalos también ahí.

## Fotos

Todas las fotos ya son reales, tomadas del Instagram [@entremasas_grill_urbano](https://www.instagram.com/entremasas_grill_urbano/) y guardadas en `assets/img/` (cada una con su versión `-640.jpg` para celular). Para cambiar alguna:

1. Reemplaza el archivo en `assets/img/` (ideal: ~1200 px de ancho para la versión grande y 640 px para la chica, formato JPG).
2. Si usas un nombre de archivo distinto, actualiza la ruta `src`/`srcset` correspondiente en `index.html`.

Para la imagen que se ve al compartir el link (WhatsApp, redes), cambia también `og:image`, `twitter:image` y el campo `"image"` del JSON-LD en el `<head>` (hoy apuntan a la foto del hero).

## Cómo completar el WhatsApp

Abre `js/main.js` y completa `CONFIG.whatsapp` con el número en formato internacional, solo dígitos:

```js
whatsapp: "56912345678",
```

- Con `whatsapp` vacío, el botón flotante y todos los botones "Reservar" llaman por teléfono (`tel:`).
- Con el número completo, esos botones abren `https://wa.me/<numero>` con un mensaje de reserva prellenado (editable en `CONFIG.mensajeReserva`).

El teléfono y los links de redes y delivery también se cambian en `CONFIG` (los de `index.html` deben coincidir).

## Cómo publicar en GitHub Pages

1. Sube la carpeta a un repositorio de GitHub (la raíz debe contener `index.html`).
2. En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Elige la rama **main** y la carpeta **/ (root)**, y guarda.
4. Tras un par de minutos el sitio queda en `https://<usuario>.github.io/<repositorio>/`.

Todas las rutas son relativas, así que no requiere configuración adicional.

## Pendiente de confirmar con el restaurant

- [ ] Número de WhatsApp para reservas.
- [ ] Horario: se usa el **horario de verano** publicado en Instagram (Lun–Sáb 12:00–23:30, Dom 12:00–22:30). Actualizar en invierno.
- [ ] WhatsApp +56 9 5091 8184: en Instagram aparece para pedidos al por mayor. Confirmar si también sirve para reservas.
- [ ] Teléfono +56 32 254 8572 (figura como "por confirmar").
- [x] Fotos reales del local, la comida y la terraza (ya incorporadas, vienen del Instagram @entremasas_grill_urbano).
- [ ] Detalles del concurso "Gana una tabla y 2 tragos" (bases, fechas, cómo participar).
- [ ] Qué es y cuándo parte "Entremasas Store".
- [ ] Dominio propio (por ejemplo `entremasas.cl`).
- [ ] Vigencia de los precios y de los links de Uber Eats, PedidosYa y Rappi.
