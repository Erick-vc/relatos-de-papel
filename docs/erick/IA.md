# Registro de uso de IA

## #1 — Datos de prueba: 500 libros (Erick, 15 dic)

**Herramienta:** Claude Code
**Prompt:** >
Tengo el proyecto relatos de papel (React + Vite), deseo que revises las itnerfaces que se encuentran en src/types/Book.ts

QUÉ QUIERO
Datos de prueba: 500 libros en español, creados con código (bucles y listas de palabras), no escritos uno a uno.

CÓMO LO QUIERO

- Dame el código completo del archivo src/data/books.ts.
- Importa el tipo con: import type { Book, Review } from '../types/Book'
- Exporta los libros con: export const books: Book[]
- Las portadas rotan entre "/covers/cover1.jpg" y "/covers/cover5.jpg".

**Resultado:** parcial (por un fallo de mi prompt)
**Qué falló y cómo lo corregí:** en el prompt indiqué 5 portadas, pero tenía 6 en public/covers. La IA siguió el prompt al pie de la letra, aunque detectó la sexta imagen y me avisó. Cambié TOTAL_COVERS de 5 a 6.
**Líneas generadas:** 232
**Tiempo estimado ahorrado:** ~2-3 h
**Captura:** docs/capturas/01-datos.webp


## #2 — Simplificar el generador de datos (Erick, 15 dic)
**Herramienta:** Claude Code
**Prompt:** "No entiendo el generador mulberry32... Simplifica books.ts para que elija los datos usando el índice del libro con %..."
**Resultado:** parcial
**Qué falló y cómo lo corregí:** al simplificar, la IA generó solo 250 títulos únicos en vez de 500. Ella misma lo detectó al comprobarlo y lo corrigió. Ahora el código usa pick(lista, índice) con %, y lo entiendo entero.
**Líneas generadas:** +39 −44
**Tiempo estimado ahorrado:** ~30 min
**Captura:** docs/capturas/erick/03-simplificar.webp
