# Validate Binary Search Tree

Para validar un BST no basta comparar cada nodo con sus hijos. Si `10` está en la rama izquierda de `8`, es inválido incluso si es hijo derecho de `4`.

```python
print(10 > 4, 10 < 8)
```

Salida:

```text
True False
```

## Solución recomendada

Cada nodo hereda un intervalo abierto. Al bajar a la izquierda sustituye el límite superior por el valor actual; a la derecha, sustituye el inferior. Estos límites resumen las restricciones de todos los ancestros. Si los dos subárboles respetan sus intervalos, el BST completo es válido.

```python
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der

def es_bst(nodo, bajo=None, alto=None):
    if nodo is None: return True
    v = nodo.valor
    if bajo is not None and v <= bajo: return False
    if alto is not None and v >= alto: return False
    return es_bst(nodo.izq,bajo,v) and es_bst(nodo.der,v,alto)

print(es_bst(Nodo(8,Nodo(4,None,Nodo(10)),Nodo(12))))
```

[Recorrido paso a paso](../walkthroughs/validate-binary-search-tree.json)

Salida:

```text
False
```

O(n + 1) tiempo y O(h + 1) espacio auxiliar en el peor caso, para `n` nodos y `h` niveles. Un fallo temprano puede evitar visitar la mayor parte del árbol.

Permitir duplicados a la derecha significa aceptar la igualdad con el límite inferior, pero no con el superior. Para diagnosticar un fallo, usa `None` como señal de ausencia de infracción: el valor `0` también puede ser una infracción.

[Problema original en LeetCode](https://leetcode.com/problems/validate-binary-search-tree/)
