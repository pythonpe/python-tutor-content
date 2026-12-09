# Meeting Rooms II

[Problema original](https://leetcode.com/problems/meeting-rooms-ii/)

Un centro debe reservar suficientes salas para sus reuniones. Cada reunión ocupa una sala desde su inicio hasta justo antes de su final; todas tienen duración positiva. En el instante 4, una reunión termina y otra empieza. Puedes reutilizar la sala si primero registras el final.

```python
eventos = [(4, 1), (4, -1)]
for hora, cambio in sorted(eventos):
    print(hora, cambio)
```

Las dos tuplas tienen el mismo instante: Python desempata por el segundo elemento, así que muestra `4 -1` antes de `4 1`.

## Solución recomendada

Cada evento es un par `(hora, cambio)`: un comienzo suma uno, un final resta uno. Recorre los eventos en orden. A la hora 4 liberas la sala de `(1, 4)` y luego registras `(4, 5)`: el contador baja a uno y vuelve a dos. Procesar el comienzo primero produciría un pico falso de tres.

Después de procesar todos los eventos de un instante, `activas` cuenta exactamente las reuniones que ocupan sala desde ese instante. El máximo también es correcto si se actualiza tras cada evento: en un empate primero restas y luego sumas, así que no creas un pico intermedio. No puedes usar menos salas que el máximo de reuniones activas; tampoco necesitas más, porque cada inicio puede ocupar una de las salas libres si el total activo no supera esa capacidad.

Para medir una duración, agrupa eventos de la misma hora: procesa todos los de la hora y luego mide el tramo hasta la siguiente. Puedes sumar un tramo si el total activo alcanza un umbral. Para registrar el primer pico, actualiza su hora solo al superar el récord anterior; en un empate, conserva la primera.

```python
def salas_necesarias(reuniones):
    eventos = []
    for inicio, fin in reuniones:
        eventos.append((inicio, 1))
        eventos.append((fin, -1))
    activas = maximo = 0
    for hora, cambio in sorted(eventos):
        activas += cambio
        maximo = max(maximo, activas)
    return maximo

reuniones = [(1, 4), (2, 6), (4, 5)]
print(salas_necesarias(reuniones))
```

[Recorrido paso a paso](../walkthroughs/meeting-rooms-ii.json)

**Complejidad.** Con `n` reuniones se crean `2n` eventos. En el peor caso, tiempo `O(n log n)` al ordenar y espacio auxiliar `O(n)` para los eventos y la copia ordenada. El barrido cuesta `O(n)`; no se usan costes esperados.
