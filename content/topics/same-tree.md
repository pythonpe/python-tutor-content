# Same Tree

Dos árboles son iguales si tienen los mismos valores en las mismas posiciones. Tener ambos un `4` debajo de la raíz no basta si uno está a la izquierda y el otro a la derecha.

```python
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der

a = Nodo(8,Nodo(4))
b = Nodo(8,None,Nodo(4))
print(a.izq is None, b.izq is None)
```

Salida:

```text
False True
```

## Solución recomendada

Compara pares en posiciones correspondientes. Dos vacíos coinciden; un solo vacío no. Si coinciden los valores, exige que coincidan ambas ramas. El cortocircuito de `and` evita comparar la segunda rama si ya hay una diferencia.

```python
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der

def iguales(a, b):
    if a is None or b is None:
        return a is b
    return a.valor == b.valor and iguales(a.izq, b.izq) and iguales(a.der, b.der)

print(iguales(Nodo(8,Nodo(4)), Nodo(8,None,Nodo(4))))
```

[Recorrido paso a paso](../walkthroughs/same-tree.json)

Salida:

```text
False
```

Con `n` y `m` nodos, tiempo O(min(n,m) + 1), alcanzable cuando se recorre todo el árbol más pequeño. Espacio auxiliar O(min(h₁,h₂) + 1), con las alturas medidas en nodos.

[Problema original en LeetCode](https://leetcode.com/problems/same-tree/)
