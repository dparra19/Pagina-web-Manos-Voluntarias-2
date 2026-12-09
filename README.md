# Manos Voluntarias · Propuesta de página web

Sitio estático (HTML + CSS, sin dependencias ni build). **Mantén todos los archivos en la misma carpeta.**

## Páginas
- `index.html`: inicio
- `que-hacemos.html`: ayuda material durante todo el año
- `donar.html`: dónde entregar material y mercadillos
- `catastrofes.html`: colaboración puntual ante emergencias
- `actividades.html`: noticias con fotos y vídeos (se alimenta de `actividades.js` y la carpeta `fotos/`)
- `participa.html`: voluntariado y socios
- `styles.css`: estilos compartidos
- `logo-manos-voluntarias.png` y `logo-webempresa.png`: logotipos (en la misma carpeta que las páginas)

## Publicar en GitHub Pages
1. Crea un repositorio y sube todos los archivos a la raíz.
2. **Settings → Pages**: *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
3. Estará en `https://TU-USUARIO.github.io/NOMBRE-REPO/`.

## Pendiente de confirmar (en amarillo en la web)
- Horario y teléfono del Centro Logístico.
- Fecha y lugar del próximo mercadillo.
- Validar con Marlín el texto de su cita (es una paráfrasis).

## Diseño
Paleta tomada del logotipo (naranja, rojo, amarillo, verde, azul y teja; variables al inicio de `styles.css`), tipografías Archivo y Public Sans. Los formularios y páginas legales enlazan a manosvoluntarias.org.

## Colaboradores
Bloque "Con la colaboración de" en el pie de todas las páginas. ElevenLabs aparece de momento como texto: falta su logotipo (sustituir el enlace `.wordmark` por una imagen).

## Actividades
Los voluntarios añaden noticias editando solo `actividades.js`; las instrucciones están en `GUIA-ACTIVIDADES.md`. Las fotos van en la carpeta `fotos/`.
