# Kth Smallest Element in a BST

En un BST, visitar izquierda, nodo y derecha (inorden) produce los valores ordenados. El k-ésimo menor llega en la visita número `k`, contando desde uno.

```python
pila = [8, 4, 2]
print(pila.pop(), pila.pop())
```

Salida:

```text
2 4
```

## Solución recomendada

Apila el camino izquierdo. Al llegar a un hueco, desapila y cuenta el nodo: toda su izquierda ya salió. Luego baja por su derecha, donde están los siguientes candidatos. La pila guarda ancestros aún no contados, no todos los valores.

```python
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der

def kesimo(nodo,k):
    pila = []
    while pila or nodo is not None:
        while nodo is not None:
            pila.append(nodo)
            nodo = nodo.izq
        nodo = pila.pop()
        k -= 1
        if k == 0: return nodo.valor
        nodo = nodo.der
    raise ValueError('k supera el tamaño del árbol')

print(kesimo(Nodo(8,Nodo(4,Nodo(2),Nodo(6)),Nodo(10)),3))
```

[Recorrido paso a paso](../walkthroughs/kth-smallest-element-in-a-bst.json)

Salida:

```text
6
```

Tiempo O(h + k), con `h` niveles y `k` visitas: cada nodo apilado ya salió o sigue pendiente en una pila de hasta `h` nodos. En el peor caso puede ser lineal en los `n` nodos. Espacio auxiliar O(h).

El problema original presupone `1 <= k <= n`. Las variantes cambian el orden de visita o el criterio de parada; no necesitan materializar todo el inorden.

[Problema original en LeetCode](https://leetcode.com/problems/kth-smallest-element-in-a-bst/)
