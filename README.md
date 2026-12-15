# Examen Tercer Parcial — Ciencias Sociales I (CBTis 179)

Examen autocalificable de 20 preguntas de opción múltiple (propósitos formativos 1 a 4; vale 30% del parcial) para primer semestre de Mecatrónica, turno vespertino, hecho con Google Apps Script. La calificación se calcula en el servidor y cada intento se guarda en una hoja de Google Sheets.

## Archivo

Todo está en `Code.gs`: configuración, preguntas, clave, calificación, registro en la hoja y la página del examen (constante `HTML_PAGE`). No se necesita ningún archivo HTML aparte.

El examen del segundo parcial quedó en `parcial2/Code.gs`.

`index.html` es la página del examen que se publica en Vercel / GitHub Pages. Pide las preguntas a Apps Script (`?api=exam`) y envía las respuestas con POST (`doPost`); Apps Script califica y guarda en la hoja. Las peticiones van sin cookies de Google, así que no falla con varias cuentas abiertas. La URL directa de Apps Script sigue funcionando.

## Instalación

1. Crea una hoja de Google Sheets nueva y entra a **Extensiones → Apps Script**.
2. Reemplaza el contenido de `Código.gs` con `Code.gs`. Si existe un archivo HTML de una versión anterior, puedes borrarlo.
3. **Implementar → Nueva implementación → Aplicación web**. Ejecutar como: **Yo**. Acceso: **Cualquier usuario**.
4. Autoriza los permisos y comparte la URL con los alumnos.

Después de cualquier cambio: **Implementar → Gestionar implementaciones → editar → Nueva versión**.

## Configuración (`CONFIG` en `Code.gs`)

| Opción | Efecto |
| --- | --- |
| `EXAM_OPEN` | `false` cierra el examen |
| `ALLOW_RETAKE` | `true` permite más de un intento por nombre |
| `SHOW_REVIEW` | `false` oculta al alumno qué preguntas acertó |
| `WEIGHT` | peso del examen en el parcial (`0.30` = 30%) |

## Probar como docente

Agrega `?prueba=1` al final de la URL para probar varias veces desde el mismo dispositivo. Usa un nombre distinto en cada prueba (el bloqueo por nombre sigue activo) y borra las filas de prueba.

## Hoja "Resultados 3er parcial"

Se crea sola la primera vez que alguien envía. Una fila por intento: fecha y hora, nombre del alumno, aciertos, calificación (0–10), puntos del 30% (0–3), minutos, salidas de pestaña y la opción marcada en cada pregunta (letra de la clave original, con ✓ o ✗). Las preguntas se muestran en orden aleatorio a cada alumno y la respuesta correcta queda 5 veces en a), 5 en b), 5 en c) y 5 en d).
