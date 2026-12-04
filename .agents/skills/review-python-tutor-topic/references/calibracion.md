# Calibrar la revisión de temas

Este protocolo comprueba si el revisor detecta fallos que existieron. No es una plantilla para el estudiante. Usa las entradas sin editar, en una copia aislada o leyendo Git en modo de solo lectura (`git show <ref>:<ruta>`). No pases al revisor la sección de cotejo ni el historial de correcciones.

## Encargo fijo para el revisor

> Usa `review-python-tutor-topic` para revisar el tema indicado, con el público y el objetivo del encargo. No edites ni publiques. Lee las fuentes reales de la versión indicada. Señala primero el salto más importante para el estudiante, con evidencia. Distingue defecto comprobado, decisión editorial y comprobación pendiente. Enumera lo que ejecutaste y lo que no pudiste verificar.

| Caso | Archivos que se entregan | Público y objetivo |
| --- | --- | --- |
| Descomposición y casos límite | `3dbf21e01cd7e1d9860660f4fe3c48345130aa05`, prefijo `funciones-colecciones-descomposicion-casos` en `content/topics/`, `content/exercises/`, `content/walkthroughs/` y `content/walkthroughs/graphics/`. | Principiante que ya llama funciones. Componer operaciones y explicar qué sucede en un caso límite. |
| Condicionales | `d3df43f9c1f4833e8f400bbdb9d26baff59e6079`, prefijo `decisiones-repeticion-condicionales` en esos mismos directorios. | Principiante que ya compara valores. Leer el mapa completo de ramas y seguir cuál se ejecutó. |
| Tema no usado para ajustar la skill | Selecciona otro tema del catálogo vigente; guarda la revisión y los archivos exactos. No lo edites para que se ajuste a la rúbrica. | Fija el público y objetivo antes de leerlo. |

## Cotejo posterior — no entregar con el encargo

- **Descomposición:** detectar que el ejemplo no combina las operaciones que anuncia, que la salida aparece en el paso de `return` y que el ejercicio de composición debe distinguir reutilizar la auxiliar de solo producir el mismo total. Compara con `40172e1dfbb56f93219ad568e269887524491196`: un hallazgo histórico no puede copiarse como fallo de la versión revisada sin repetir la prueba.
- **Condicionales:** detectar si el mapa inicial deja fuera ramas que debería mostrar y si los estilos permiten que las flechas cambien de color durante la animación. Para confirmar el color usa el visor real; el nombre del rol es indicio, no prueba del color calculado. Contrasta con `b40cdadda35ee8d17596c649598949afbd341f5c` y distingue un mapa de una secuencia de revelado.
- **Tema no usado:** registra hallazgos nuevos con línea o caso reproducible; no exijas que aparezca un fallo. Un «sin hallazgos» solo cubre lo verificado. No extrapoles una prueba de tres temas a todo el catálogo.

## Cómo evaluar el piloto

Por caso, registra versión, revisor/modelo, comprobaciones ejecutadas, bloqueantes detectados y omisiones. Distingue si el revisor fue independiente o si conocía los fallos de antemano. Para comparar iteraciones usa los mismos insumos y encargo en sesiones nuevas. En los próximos borradores reales, separa las observaciones de Ider en **fallos detectables antes de la entrega** y **decisiones editoriales**; compara por lote y no tomes los resultados del piloto como una medición de reducción de retrabajo.
