# Mi 2027

PWA personal para el iPhone: dinero del mes, 8 metas (64 pasos), agenda, reportes y "Mi semana".

- Sin servidor ni base de datos: los datos viven en el navegador del teléfono (localStorage) y las fotos en IndexedDB.
- Respaldo y restauración en Ajustes (JSON) y exportación de movimientos en CSV.
- Archivos estáticos: `index.html`, `styles.css`, `app.js`, `sw.js`, `manifest.webmanifest`, `icons/`.

Probar en local: `python3 -m http.server` y abrir http://localhost:8000
