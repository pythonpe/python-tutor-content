# Number of Connected Components in an Undirected Graph

Un directorio enumera todos los equipos, incluso los que no tienen ningún enlace. Un componente reúne equipos unidos por caminos de cualquier longitud. Aquí los IDs van de `0` a `n-1`: crear la lista de vecinos con `n` posiciones conserva a los aislados.

[Problema original en LeetCode](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/)

```python
def vecinos_de(n, aristas):
    vecinos = [[] for _ in range(n)]
    for a, b in aristas:
        vecinos[a].append(b)
        vecinos[b].append(a)
    return vecinos

print(vecinos_de(3, [(0, 1)]))
```

## Solución recomendada

Repite la exploración desde cada vértice que siga sin marcar. Comparte la misma lista `visto` entre búsquedas. Una exploración no puede salir del componente de su inicio: cada paso usa una arista. Tampoco puede dejar un vértice del componente fuera: si existiera, el primer paso hacia un vértice no marcado en algún camino lo habría hecho entrar en la pila. Por eso cada grupo se añade una sola vez. Los aislados devuelven grupos de un solo elemento. Si necesitas tamaños, aplica `len()` a cada grupo. Para saber si dos equipos están juntos, busca un grupo que contenga ambos, incluso cuando los dos IDs coincidan.

```python
def vecinos_de(n, aristas):
    vecinos = [[] for _ in range(n)]
    for a, b in aristas:
        vecinos[a].append(b)
        vecinos[b].append(a)
    return vecinos


def explorar(inicio, vecinos, visto):
    visto[inicio] = True
    pila = [inicio]
    grupo = []
    while pila:
        actual = pila.pop()
        grupo.append(actual)
        for vecino in vecinos[actual]:
            if not visto[vecino]:
                visto[vecino] = True
                pila.append(vecino)
    return grupo


def componentes(n, aristas):
    vecinos = vecinos_de(n, aristas)
    visto = [False] * n
    grupos = []
    for inicio in range(n):
        if not visto[inicio]:
            grupos.append(explorar(inicio, vecinos, visto))
    return grupos

grupos = componentes(5, [(0, 1), (1, 2)])
print(len(grupos))
```

[Recorrido de la solución](../walkthroughs/number-of-connected-components-in-an-undirected-graph.json)

**Coste:** O(V + E) tiempo y O(V + E) espacio de peor caso, con V vértices y E aristas no dirigidas. El recorrido consulta marcas por índice y lee dos entradas de vecinos por arista. Las listas de grupos guardan V IDs en total.
