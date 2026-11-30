# Árboles, grafos y recorridos

Un árbol conecta nodos por niveles sin ciclos. Un grafo puede tener conexiones que vuelven a un nodo ya visto. Para evitar repetir trabajo, marca los nodos cuando los descubres.

Una búsqueda en anchura, BFS, usa una cola y se mueve por distancia desde el inicio. Sirve para hallar un camino con la menor cantidad de conexiones cuando todas cuestan lo mismo. DFS explora una rama antes de volver y se puede escribir con una pila o recursión.

```python
from collections import deque

grafo = {"A": ["B", "C"], "B": ["D"], "C": [], "D": []}
cola = deque(["A"])
vistos = {"A"}
orden = []
while cola:
    nodo = cola.popleft()
    orden.append(nodo)
    for vecino in grafo[nodo]:
        if vecino not in vistos:
            vistos.add(vecino)
            cola.append(vecino)
print(" ".join(orden))
```

[Recorrido paso a paso](../walkthroughs/estructuras-algoritmos-arboles-grafos.json)

> [!TIP]
> Marca cada nodo cuando lo encolas para que dos vecinos no lo agreguen dos veces.
