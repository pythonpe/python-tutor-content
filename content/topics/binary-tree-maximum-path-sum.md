# Binary Tree Maximum Path Sum

Un camino conecta nodos por enlaces sin repetir ninguno. Puede empezar y terminar lejos de la raíz. Si desde un nodo tomas ambas ramas, ese nodo es el punto más alto del camino y no puedes continuar también hacia su padre.

```python
print(5 + max(0, -6) + max(0, 7))
```

Salida:

```text
12
```

## Solución recomendada

En postorden calcula dos resultados distintos. Para el mejor camino que termina arriba, comunica al padre el valor del nodo más la mejor ganancia de un solo hijo. Para un camino ya completo, combina ambos hijos y actualiza `mejor`. Toda ruta no vacía tiene un nodo más alto y se considera justo al calcular ese nodo. Sustituye ganancias negativas por cero y parte de `-inf` para que no gane un camino vacío.

```python
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der

def suma_maxima(raiz):
    mejor = float('-inf')
    def ganar(nodo):
        nonlocal mejor
        if nodo is None: return 0
        i = max(0,ganar(nodo.izq))
        d = max(0,ganar(nodo.der))
        mejor = max(mejor,nodo.valor+i+d)
        return nodo.valor+max(i,d)
    ganar(raiz)
    return mejor

print(suma_maxima(Nodo(-10,Nodo(5,Nodo(4),Nodo(7)),Nodo(-6))))
```

[Recorrido paso a paso](../walkthroughs/binary-tree-maximum-path-sum.json)

Salida:

```text
16
```

Θ(n) tiempo para `n` nodos y Θ(h + 1) espacio auxiliar para `h` niveles. Una cadena es el peor caso de profundidad de pila.

La entrada del problema original no es vacía. Para un camino que deba llegar a una hoja, no trates una ganancia negativa como opcional: si el nodo tiene un solo hijo, el camino debe seguir por él.

[Problema original en LeetCode](https://leetcode.com/problems/binary-tree-maximum-path-sum/)
