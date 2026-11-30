# Búsqueda binaria, recursión y memoización

La búsqueda binaria usa una lista ordenada. Compara con el elemento del medio y descarta la mitad que ya no puede contener la respuesta.

En una solución recursiva, una función se llama con una versión más pequeña del problema hasta llegar a un caso base. Con memoización guardas resultados ya calculados, algo útil si distintas ramas repiten el mismo subproblema.

```python
from functools import cache

@cache
def caminos(n):
    if n <= 1:
        return 1
    return caminos(n - 1) + caminos(n - 2)

print(caminos(3))
```

[Recorrido paso a paso](../walkthroughs/estructuras-algoritmos-busqueda-recursion.json)

> [!TIP]
> En recursión, define primero cómo parar. Guarda resultados si el mismo caso vuelve a aparecer.
