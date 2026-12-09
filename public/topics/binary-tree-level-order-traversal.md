# Binary Tree Level Order Traversal

En un recorrido por niveles visitas todos los nodos a la misma distancia de la raíz antes de bajar. Una cola mantiene el orden de llegada: salen primero los nodos añadidos antes.

```python
from collections import deque
cola = deque([3, 10])
print(cola.popleft(), list(cola))
```

Salida:

```text
3 [10]
```

## Solución recomendada

Antes de empezar un nivel, toma `len(cola)`. Procesa exactamente ese número: los hijos se agregan detrás y quedan pendientes para el siguiente nivel. Como cada padre agrega primero su hijo izquierdo, se conserva el orden de izquierda a derecha.

```python
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der

from collections import deque

def por_niveles(raiz):
    if raiz is None: return []
    cola = deque([raiz])
    salida = []
    while cola:
        nivel = []
        for _ in range(len(cola)):
            nodo = cola.popleft()
            nivel.append(nodo.valor)
            if nodo.izq is not None: cola.append(nodo.izq)
            if nodo.der is not None: cola.append(nodo.der)
        salida.append(nivel)
    return salida

print(por_niveles(Nodo(8,Nodo(3,Nodo(1)),Nodo(10))))
```

[Recorrido paso a paso](../walkthroughs/binary-tree-level-order-traversal.json)

Salida:

```text
[[8], [3, 10], [1]]
```

Tiempo Θ(n) para `n` nodos no vacíos. Espacio auxiliar O(w) para `w` nodos en el nivel más ancho: la cola mezcla como máximo dos niveles contiguos. La salida ocupa Θ(n) y se cuenta aparte.

`por_niveles()` devuelve listas no vacías. Puedes tomar el último valor con `nivel[-1]` o invertir una lista con `nivel[::-1]` sin cambiar el recorrido de la cola.

[Problema original en LeetCode](https://leetcode.com/problems/binary-tree-level-order-traversal/)
