# Frentazo

Juego web de adivinar palabras con el móvil en la frente. Sin dependencias ni base de datos.

## Cómo se juega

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

## Añadir palabras

Están en `public/words.js`, una lista por categoría.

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
