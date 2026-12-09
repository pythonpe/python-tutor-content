# Lowest Common Ancestor of a Binary Search Tree

En un árbol binario de búsqueda (BST) con valores únicos, todos los valores de la izquierda son menores que el nodo y todos los de la derecha son mayores. Si dos objetivos están en el mismo lado, su ancestro común más bajo también está allí.

```python
print(2 < 8 and 6 < 8, 2 < 4 < 6)
```

Salida:

```text
True True
```

## Solución recomendada

Ordena los dos valores como `menor` y `mayor`. Si ambos quedan a un lado del nodo actual, descarta el otro lado. El primer nodo que cae dentro del intervalo cerrado es uno de los objetivos o separa sus caminos. Ningún descendiente suyo puede cubrir ambos en ese punto. Los dos valores deben existir.

```python
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der

def ancestro(nodo, a, b):
    menor, mayor = min(a,b), max(a,b)
    while nodo is not None:
        if mayor < nodo.valor:
            nodo = nodo.izq
        elif menor > nodo.valor:
            nodo = nodo.der
        else:
            return nodo

a = Nodo(8,Nodo(4,Nodo(2),Nodo(6)),Nodo(10))
print(ancestro(a,2,6).valor)
```

[Recorrido paso a paso](../walkthroughs/lowest-common-ancestor-of-a-binary-search-tree.json)

Salida:

```text
4
```

O(h) tiempo, con `h` niveles, alcanzable si se desciende casi hasta una hoja. En un árbol en cadena puede ser lineal; el bucle usa O(1) espacio auxiliar.

Buscar un solo valor usa el mismo principio: si no coincide, desciende al lado que podría contenerlo. Un descenso equivale a recorrer una arista; regresar en el nodo inicial tiene coste de cero descensos.

[Problema original en LeetCode](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/)
