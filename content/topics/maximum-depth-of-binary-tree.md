# Maximum Depth of Binary Tree

La profundidad máxima cuenta nodos en el camino más largo desde la raíz hasta una hoja. El árbol vacío tiene profundidad cero. Cada nodo agrega uno a la mayor profundidad de sus dos hijos.

```python
print(1 + max(2, 1))
```

Salida:

```text
3
```

## Solución recomendada

Pide a cada hijo un único número, su profundidad. Todo camino desde el nodo actual continúa en un solo hijo, así que tomar el máximo y sumar uno cubre el camino más largo sin mezclar ramas.

```python
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der

def profundidad(nodo):
    if nodo is None:
        return 0
    return 1 + max(profundidad(nodo.izq), profundidad(nodo.der))

print(profundidad(Nodo(8, Nodo(3, Nodo(1)), Nodo(10))))
```

[Recorrido paso a paso](../walkthroughs/maximum-depth-of-binary-tree.json)

Salida:

```text
3
```

Tiempo Θ(n) y espacio auxiliar Θ(h + 1), para `n` nodos y `h` niveles. En el peor caso, una cadena necesita Θ(n) marcos de pila.

Para un mínimo, toma nota del caso con un solo hijo: un enlace vacío no es un camino a hoja. Para medir aristas en lugar de nodos, puedes hacer que la hoja reciba dos alturas `-1` y devuelva cero.

[Problema original en LeetCode](https://leetcode.com/problems/maximum-depth-of-binary-tree/)
