# Ordenación con `key` y criterios compuestos

Hay tres tareas: Sol tiene prioridad 2, Nube tiene prioridad 1 y Luna tiene prioridad 2. Queremos poner primero la prioridad más baja. ¿En qué orden quedan Sol y Luna, que tienen la misma prioridad?

Con `key` le pasas a `sorted()` una función que recibe una tarea y devuelve su **clave de ordenación**: el valor que Python compara. En `lambda tarea: tarea[1]`, `tarea` es el par completo y `tarea[1]` es su prioridad. La clave guía el orden; la lista nueva contiene los pares originales, no las claves.

En la primera llamada, la clave es solo la prioridad. En la segunda, ponemos ambos criterios en una tupla `(prioridad, nombre)`, con la prioridad primero.

```python
tareas = [("Sol", 2), ("Nube", 1), ("Luna", 2)]
por_prioridad = sorted(tareas, key=lambda tarea: tarea[1])
por_prioridad_y_nombre = sorted(tareas, key=lambda tarea: (tarea[1], tarea[0]))
print(por_prioridad)
print(por_prioridad_y_nombre)
```

[Recorrido paso a paso](../walkthroughs/comportamiento-python-ordenacion-claves-criterios.json)

| Tarea | Clave de la primera llamada | Clave de la segunda llamada |
| --- | --- | --- |
| Sol | `2` | `(2, "Sol")` |
| Nube | `1` | `(1, "Nube")` |
| Luna | `2` | `(2, "Luna")` |

En la primera llamada, Sol y Luna empatan en toda la clave (`2`). La ordenación es **estable**: Sol queda antes de Luna porque así aparecen en `tareas`.

En la segunda llamada, la función devuelve `(tarea[1], tarea[0])`: una tupla con prioridad y nombre. Python compara primero la prioridad. Nube queda antes de Luna por el `1`, aunque `"Nube"` vaya después de `"Luna"` por nombre. Solo si la primera posición empata se compara la segunda: entre `(2, "Sol")` y `(2, "Luna")`, el nombre pone a Luna antes de Sol. Si toda la tupla empatara, se conservaría el orden de entrada.

Los dos `print()` muestran, en ese orden:

```text
[('Nube', 1), ('Sol', 2), ('Luna', 2)]
[('Nube', 1), ('Luna', 2), ('Sol', 2)]
```

Ambas llamadas a `sorted()` parten de `tareas` y devuelven listas nuevas. Si añades `print(tareas)` al final, verás que el orden original sigue intacto: Sol, Nube, Luna. En cambio, `tareas.sort(key=lambda tarea: tarea[1])` reordena esa misma lista por prioridad y devuelve `None`. Antes de probarlo, predice qué mostraría `print(tareas.sort(key=lambda tarea: tarea[1]))` y qué orden verías en un `print(tareas)` posterior.
