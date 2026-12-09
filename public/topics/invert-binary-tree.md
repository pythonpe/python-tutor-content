# Invert Binary Tree

Invertir un árbol es intercambiar los dos enlaces de cada nodo, no intercambiar sus valores. Un hijo puede ser `None`. El primer intercambio mueve el subárbol completo; no modifica sus enlaces internos.

```python
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der

a = Nodo(8, Nodo(3, Nodo(1)), Nodo(10))
a.izq, a.der = a.der, a.izq
print(a.izq.valor, a.der.izq.valor)
```

Salida:

```text
10 1
```

## Solución recomendada

Intercambia primero los enlaces del nodo actual y visita los dos hijos resultantes. En `None` no hay enlaces que cambiar. Si cada llamada invierte correctamente su subárbol, tras intercambiar ambos lados queda invertido todo el árbol. Devuelve la misma raíz.

```python
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der

def invertir(nodo):
    if nodo is None:
        return None
    nodo.izq, nodo.der = nodo.der, nodo.izq
    invertir(nodo.izq)
    invertir(nodo.der)
    return nodo

a = Nodo(8, Nodo(3, Nodo(1)), Nodo(10))
b = invertir(a)
assert a is b
print(b.izq.valor, b.der.valor, b.der.der.valor)
```

[Recorrido paso a paso](../walkthroughs/invert-binary-tree.json)

Salida:

```text
10 3 1
```

Tiempo Θ(n), con `n` nodos; espacio auxiliar Θ(h + 1), con `h` niveles, por la pila. Con un árbol en cadena, `h = n` y Python puede alcanzar su límite de recursión.

[Problema original en LeetCode](https://leetcode.com/problems/invert-binary-tree/)
