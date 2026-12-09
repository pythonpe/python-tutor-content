# Graph Valid Tree

Para que una red no dirigida sea un árbol necesita llegar a todos los vértices sin dar una vuelta en círculo. Para este problema usa IDs de `0` a `n-1` y aristas sin duplicados ni bucles. Una sola arista debe aparecer en las listas de ambos extremos.

[Problema original en LeetCode](https://leetcode.com/problems/graph-valid-tree/)

```python
def vecinos_de(n, aristas):
    vecinos = [[] for _ in range(n)]
    for a, b in aristas:
        vecinos[a].append(b)
        vecinos[b].append(a)
    return vecinos

print(vecinos_de(3, [(0, 1), (1, 2)]))
```

## Solución recomendada

Primero verifica que haya `n - 1` aristas. Luego explora desde 0 marcando cada vértice al apilar. Para ver por qué basta: cada descubrimiento usa una arista que une un vértice nuevo con los ya alcanzados. Llegar a los otros `n - 1` vértices consume exactamente `n - 1` aristas distintas que no forman ciclos. Si el total coincide, no queda ninguna arista adicional que pueda cerrar un ciclo. Y si algo queda sin visitar, no hay árbol, aunque el total de aristas sea correcto. Aquí descartamos la red vacía. Para probar una reparación puedes crear una lista nueva con `aristas + [nueva]` o quitar una posición con `aristas[:i] + aristas[i+1:]` y reutilizar la prueba.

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


def es_arbol(n, aristas):
    if n == 0 or len(aristas) != n - 1:
        return False
    vecinos = vecinos_de(n, aristas)
    return len(explorar(0, vecinos, [False] * n)) == n

print(es_arbol(4, [(0, 1), (1, 2), (2, 0)]))
```

[Recorrido de la solución](../walkthroughs/graph-valid-tree.json)

**Coste:** O(V + E) tiempo y espacio de peor caso como cota en función de V vértices y E aristas. La rama que sí explora tiene E = V − 1, así que la función tarda O(V) en el peor caso y usa O(V) auxiliar; el descarte solo consulta la longitud de la lista.
