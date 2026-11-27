# Examen Segundo Parcial — Ciencias Sociales I (CBTis 179)

Examen autocalificable de 10 preguntas de opción múltiple (propósitos formativos 3 y 4) para primer semestre de Mecatrónica, turno vespertino, hecho con Google Apps Script. La calificación se calcula en el servidor y cada intento se guarda en una hoja de Google Sheets.

## Archivo

Todo está en `Code.gs`: configuración, preguntas, clave, calificación, registro en la hoja y la página del examen (constante `HTML_PAGE`). No se necesita ningún archivo HTML aparte.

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

## Probar como docente

Agrega `?prueba=1` al final de la URL para probar varias veces desde el mismo dispositivo. Usa un nombre distinto en cada prueba (el bloqueo por nombre sigue activo) y borra las filas de prueba.

## Hoja "Resultados"

Una fila por intento: fecha y hora, nombre del alumno, aciertos, calificación (0–10), minutos, salidas de pestaña y la opción marcada en cada pregunta (letra de la clave original, con ✓ o ✗). Las preguntas y opciones se muestran en orden aleatorio a cada alumno.
