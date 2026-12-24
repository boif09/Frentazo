# Frentazo · Juegos

Juegos web para jugar en casa con un solo móvil. Sin dependencias ni base de datos.
La entrada es un menú y cada juego tiene su dirección:

| Dirección | Juego | Archivos en `public/` |
|---|---|---|
| `/` | Menú | `index.html` |
| `/frentazo` | Adivinar palabras con el móvil en la frente | `frentazo.*`, `frentazo-data.js` |
| `/mas-o-menos` | ¿Qué pesa más, qué es más alto, qué fue antes...? | `mas-o-menos.*`, `mas-o-menos-data.js` |
| `/pelis-emoji` | Adivinar pelis y series por sus emojis | `pelis-emoji.*`, `pelis-emoji-data.js` |
| `/reflejos` | Duelo de reflejos para dos | `reflejos.*` |
| `/bomba` | Contestar antes de que explote, con el móvil en la mesa | `bomba.*`, `bomba-data.js` |

Lo compartido (sonido, jugadores, clasificación) está en `common.js` y `styles.css`.
Para añadir un juego: su `.html` y `.js`, la lista `PAGES` de `server.js`, `SHELL` de `sw.js` y una tarjeta en `index.html`.

## Cómo se juega a Frentazo

1. Elige categoría y ponte el móvil apaisado en la frente: la cuenta atrás empieza sola.
2. Los demás te dan pistas o hacen mímica.
3. **Acierto:** inclina la pantalla hacia el suelo. **Pasar:** inclínala hacia el techo. Vuelve a la frente para ver la siguiente.
4. Al acabar salen las palabras; si alguna se contó mal, tócala para cambiarla.

Si no hay sensor o no se le da permiso, aparecen los botones "Pasar" y "¡Acierto!".
Las palabras no se repiten hasta que salen todas las de la categoría (se recuerda en cada móvil).

## Arranque

```bash
npm start    # http://localhost:3000/
npm test
```

El sensor de inclinación solo funciona con HTTPS (o en `localhost`).

## Añadir contenido

Palabras, comparaciones y pelis están en los archivos `public/*-data.js`. `npm test` avisa de repetidos.

## App instalable (PWA)

Android: Chrome → menú → "Instalar aplicación". iPhone: Safari → Compartir → "Añadir a pantalla de inicio".
Una vez abierta funciona también sin conexión. Los iconos se generan con `node scripts/make-icons.js`.

## Despliegue

pm2 (`ecosystem.config.cjs`, puerto 3003) detrás de nginx (`nginx-frentazo.conf.example`). Para actualizar:

```bash
cd /opt/apps/frentazo
git pull --ff-only
npm test
pm2 restart frentazo
```
