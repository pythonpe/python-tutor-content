# Pacific Atlantic Water Flow

Si el agua baja de 4 a 2, desde la costa puedes reconstruir ese camino al revés: de 2 a 4. En una meseta puedes avanzar en ambos sentidos. La cuadrícula usa filas y columnas desde cero; el Pacífico toca arriba e izquierda y el Atlántico abajo y derecha.

[Problema original en LeetCode](https://leetcode.com/problems/pacific-atlantic-water-flow/)

```python
altura_actual, vecinas = 2, [1, 2, 4]
print([v for v in vecinas if v >= altura_actual])
```

## Solución recomendada

Empieza con las celdas de una costa ya marcadas y apiladas. Al sacar una celda, permite pasos hacia vecinas de altura mayor o igual y marca al apilar. Cada camino así encontrado se puede invertir para que el agua baje (o se mantenga al mismo nivel) hasta esa costa. A la inversa, todo camino de agua válido se puede recorrer desde su extremo costero con esta regla, así que ninguna celda válida queda fuera. Repite para la otra costa y toma la intersección con `&`. La diferencia `p - a` se queda solo con las celdas del Pacífico; `len()` permite contar cualquiera de esos conjuntos. `sorted()` sirve aquí solo para que la impresión sea reproducible.

```python
def desde(alturas, borde):
    filas, columnas = len(alturas), len(alturas[0])
    visto = set(borde)
    pila = list(borde)
    while pila:
        f, c = pila.pop()
        for df, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            a, b = f + df, c + dc
            if (0 <= a < filas and 0 <= b < columnas
                    and (a, b) not in visto and alturas[a][b] >= alturas[f][c]):
                visto.add((a, b))
                pila.append((a, b))
    return visto


def costas(alturas):
    filas, columnas = len(alturas), len(alturas[0])
    pacifico = [(0, c) for c in range(columnas)]
    pacifico += [(f, 0) for f in range(1, filas)]
    atlantico = [(filas - 1, c) for c in range(columnas)]
    atlantico += [(f, columnas - 1) for f in range(filas - 1)]
    return desde(alturas, pacifico), desde(alturas, atlantico)

p, a = costas([[1, 2], [2, 1]])
print(sorted(p & a))
```

[Recorrido de la solución](../walkthroughs/pacific-atlantic-water-flow.json)

**Coste:** para F filas, C columnas y N = F·C, O(N) tiempo esperado y O(N) espacio de peor caso en la búsqueda y la intersección. Las operaciones con conjuntos son esperadas y con colisiones adversas el tiempo puede ser O(N²). Ordenar K resultados para mostrarlos añade O(K log K) tiempo de peor caso y O(K) espacio; no hace falta para encontrar las celdas.
