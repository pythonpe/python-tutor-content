# Subtree of Another Tree

Un subárbol con raíz en un nodo incluye a todos sus descendientes. Si buscas una hoja `4`, un nodo `4` con un hijo no sirve, aunque tenga el mismo valor.

```python
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der

a = Nodo(4,Nodo(2))
print(a.valor == 4, a.izq is None)
```

Salida:

```text
True False
```

## Solución recomendada

Usa la comparación de árboles del tema anterior en cada raíz candidata. Si falla, explora ambos hijos: toda raíz candidata es la raíz actual o pertenece a uno de esos dos subárboles. Trata un patrón vacío como presente por convenio.

```python
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der

def iguales(a,b):
    if a is None or b is None:
        return a is b
    return a.valor == b.valor and iguales(a.izq,b.izq) and iguales(a.der,b.der)

def contiene(a,b):
    if b is None: return True
    if a is None: return False
    return iguales(a,b) or contiene(a.izq,b) or contiene(a.der,b)

print(contiene(Nodo(4,Nodo(2),Nodo(4)), Nodo(4)))
```

[Recorrido paso a paso](../walkthroughs/subtree-of-another-tree.json)

Salida:

```text
True
```

Para `n` nodos del árbol y `m` del patrón no vacío, O(nm + 1) en el peor caso: valores repetidos pueden forzar comparaciones largas en muchas raíces. La pila usa O(h + 1), con `h` la altura del árbol buscado: al comparar se sigue bajando desde la raíz candidata, no se inicia otra búsqueda desde arriba.

Para contar coincidencias se suman resultados de ambas ramas. Para localizar la más cercana, cada rama puede informar una distancia o un centinela `-1`: compara solo las distancias reales.

[Problema original en LeetCode](https://leetcode.com/problems/subtree-of-another-tree/)
