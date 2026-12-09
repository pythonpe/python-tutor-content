# Number of Islands

En un plano, el borde común permite pasar de una parcela a otra; una esquina no. Modela cada celda de tierra (`"1"`) como un vértice y cada paso horizontal o vertical a otra celda de tierra como una conexión. El ejemplo separa dos celdas que solo se tocan en diagonal.

[Problema original en LeetCode](https://leetcode.com/problems/number-of-islands/)

```python
tierra = {(0, 0), (1, 1)}
print((0, 1) in tierra, (1, 0) in tierra)
```

## Solución recomendada

La búsqueda en profundidad usa una pila: `append()` agrega un pendiente y `pop()` toma el último. Cada vez que el escaneo encuentra tierra sin visitar, inicia una isla. Marca al apilar para que dos vecinos no añadan la misma celda. Cuenta las celdas extraídas para obtener el área; la cantidad de áreas es la cantidad de islas. El recorrido muestra las celdas de tierra A = `(0, 0)`, B = `(0, 1)` y C = `(1, 2)`. Cada expansión sigue solo conexiones válidas; si quedara una celda de la misma isla sin visitar, en un camino hasta ella habría un primer vecino no visitado que el bucle habría apilado. Así, cada búsqueda vacía exactamente una isla y el escaneo no la vuelve a contar.

```python
def areas(mapa):
    if not mapa or not mapa[0]:
        return []
    filas, cols = len(mapa), len(mapa[0])
    visto = [[False] * cols for _ in range(filas)]
    tamanos = []
    for f in range(filas):
        for c in range(cols):
            if mapa[f][c] != '1' or visto[f][c]:
                continue
            visto[f][c] = True
            pila = [(f, c)]
            area = 0
            while pila:
                r, s = pila.pop()
                area += 1
                for dr, ds in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    a, b = r + dr, s + ds
                    if (0 <= a < filas and 0 <= b < cols
                            and mapa[a][b] == '1' and not visto[a][b]):
                        visto[a][b] = True
                        pila.append((a, b))
            tamanos.append(area)
    return tamanos

mapa = ['110', '001']
print(len(areas(mapa)))
```

[Recorrido de la solución](../walkthroughs/number-of-islands.json)

**Coste:** para F filas y C columnas en una cuadrícula no vacía, O(F·C) tiempo de peor caso y O(F·C) espacio de peor caso, incluyendo marcas, pila y lista de áreas. No depende de dispersión: las marcas se consultan por índice.
