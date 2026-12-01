# Recursos del portfolio

## Portada suministrada por el usuario

Las referencias principales actuales son `EJEMPLO PC.jpg` y `EJEMPLO CELULAR.jpg`, usadas solo para estudiar la composición centrada. Sus pantallas de ejemplo no sustituyen las pantallas originales de los mockups.

- `public/Contenido Grafico/Portada EJEMPLO.png`: referencia de composición; no se renderiza en la web.
- `Fondo portada.PNG`: fondo real usado en la portada.
- `Mockup Notebook.PNG` y `Mockup Celular.PNG`: archivos originales independientes, con sus pantallas intactas. La notebook muestra Natura Ludmi y el celular el catálogo que viene incorporado en el asset; no se añadieron esos trabajos al portfolio como clientes.

Aunque terminan en `.PNG`, el fondo y ambos mockups contienen datos **JPEG**. Los mockups son opacos, con fondo blanco. Se conservan los archivos sin modificar y se aplica un `clip-path` a su silueta en HTML/CSS. Los contornos, coordenadas y dimensiones están en `src/components/device-clips.ts`. No se utilizan blend modes ni se generan imágenes alternativas.

## Tipografía

Manrope Variable e Instrument Serif Italic, del repositorio oficial de Google Fonts. Alojadas en `public/fonts` mediante `next/font/local`, sin peticiones a Google durante la navegación. Licencias SIL Open Font License incluidas.

- https://github.com/google/fonts/tree/main/ofl/manrope
- https://github.com/google/fonts/tree/main/ofl/instrumentserif

## Capturas de Natura Ludmi

`public/projects/natura-desktop.webp` y `natura-mobile.webp` provienen de `test-results/desktop.png` y `test-results/mobile.png` del proyecto local Natura Ludmi. Se recortaron y convirtieron a WebP sin recrear ni alterar el contenido del sitio. Corresponden a la **maqueta local**; no se verificó que la URL pública muestre esa misma versión. La interfaz incluye esa aclaración.

Natura Ludmi mantiene su propio `ASSET_SOURCES.md` con las fuentes de su logo, fotografías y portada. Estas capturas documentan la demo, sin presentar a la marca como cliente publicado.

No se copiaron recursos ni código de South Projects. Su HTML y estilos públicos se consultaron para estudiar jerarquía, anchos de lectura, espaciado, énfasis y comportamiento responsive.

## Portada blanca de YATSAR

Los archivos `public/hero/isotype-stone.png`, `isotype-grass.png` y `hero-grass.png` son copias sin alteraciones de los tres PNG proporcionados por el usuario. Ambos isotipos conservan el mismo lienzo de 1312 × 1199 para alinear el reveal circular. El logo oficial existente se presenta en negro únicamente en la navbar.

`src/lib/globe-land.json` contiene puntos continentales derivados del conjunto Natural Earth 1:110m, obtenido de https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson. El globo se proyecta y dibuja localmente, sin peticiones externas durante la navegación.

## Galería de últimos trabajos

`public/projects/aj-plus.png`, `glow-up.png` y `nnz-home.png` son copias sin cambios de los PNG adjuntos por el usuario (`daf7853f-5213-448f-8f0c-e481a23a752f.png`, `46af5c5a-7fea-4717-9c8c-4a8ac5995450.png` y `26028947-be94-48bc-865b-b0dc893c01dc.png`, respectivamente). La galería conserva los nombres, categorías y enlaces existentes de AJ PLUS, GLOW UP y NNZ HOME.

## Marcas
Cinco logos originales adjuntos por el usuario, conservados sin cambios en public/brands/. La presentación monocroma usa filtros SVG para convertir el fondo plano en transparencia y el símbolo en blanco, sin redibujar el diseño: AJ PLUS, NNZ HOME, GLOW UP, EBEN EZER y El Rincón del Ahorro.


## Servicios
Fotografías adjuntas por el usuario, copiadas sin alterar a public/services/:
- paginas-web.png: b9134992-d159-4209-a1ea-aeb729739703.png.
- tiendas-online.png: c30e8d63-a6b7-495a-81bb-51d071e55d35.png.
- software.png: 40d05283-825b-45db-9ad2-3d02f7331f51.png.
- automatizacion.png: 12e141d0-85c5-42fc-b5b8-e27345892ce8.png.

Textos, funcionalidades, rutas y fotografías de servicios se configuran en src/lib/service-details.ts. Las páginas individuales se generan estáticamente desde esos datos. El WhatsApp utiliza la configuración central existente.

## Césped exclusivo para móvil
public/hero/hero-grass-mobile.png: PNG original adjunto por el usuario como Valle de hierba exuberante con flores silvestres.png (1086 × 1448, con transparencia). Copiado sin editar; se presenta completo y proporcional solo hasta 767px. El escritorio conserva public/hero/hero-grass.png.
