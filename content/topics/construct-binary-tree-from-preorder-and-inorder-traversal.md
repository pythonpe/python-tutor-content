# Construct Binary Tree From Preorder and Inorder Traversal

Preorden visita raíz, izquierda, derecha. Inorden visita izquierda, raíz, derecha. Con valores únicos, el primero de preorden identifica la raíz y su posición en inorden separa los dos subárboles.

```python
orden = [1, 4, 6, 8, 10]
i = orden.index(8)
print(orden[:i], orden[i+1:])
```

Salida:

```text
[1, 4, 6] [10]
```

## Solución recomendada

Construye un diccionario de posiciones. Usa intervalos de inorden `[inicio, fin)` sin copiar listas. El siguiente dato de preorden es la raíz del intervalo no vacío; avanza el cursor y construye su izquierda antes de su derecha. Cada intervalo vacío no consume datos. Con recorridos válidos y valores distintos, ambos intervalos son menores y determinan de forma única sus árboles.

```python
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der

def construir(pre,inorden):
    posiciones = {v:i for i,v in enumerate(inorden)}
    cursor = 0
    def armar(inicio,fin):
        nonlocal cursor
        if inicio == fin: return None
        raiz = Nodo(pre[cursor])
        cursor += 1
        medio = posiciones[raiz.valor]
        raiz.izq = armar(inicio,medio)
        raiz.der = armar(medio+1,fin)
        return raiz
    return armar(0,len(inorden))

a = construir([8,4,1,6,10],[1,4,6,8,10])
print(a.valor, a.izq.valor, a.izq.der.valor, a.der.valor)
```

[Recorrido paso a paso](../walkthroughs/construct-binary-tree-from-preorder-and-inorder-traversal.json)

Salida:

```text
8 4 6 10
```

Para `n` valores, Θ(n) tiempo esperado por el acceso al diccionario; con colisiones extremas el peor caso puede ser cuadrático. Espacio auxiliar Θ(n + h + 1) para el mapa y la pila de altura `h`; los `n` nodos nuevos son la salida.

`nonlocal cursor` permite actualizar el cursor de `construir()` desde `armar()`. Si en cambio lees postorden de derecha a izquierda, consume raíz, rama derecha y rama izquierda, en ese orden.

[Problema original en LeetCode](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/)
