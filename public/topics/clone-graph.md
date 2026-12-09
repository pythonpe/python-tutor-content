# Clone Graph

Dos estaciones pueden tener el mismo rótulo sin ser la misma estación. En Python, `is` compara identidad: dos instancias distintas de `Nodo` no pasan esa prueba aunque guarden el mismo valor. Cada nodo guarda los objetos de sus vecinos, no sus rótulos.

[Problema original en LeetCode](https://leetcode.com/problems/clone-graph/)

```python
class Nodo:
    def __init__(self, valor):
        self.valor = valor
        self.vecinos = []

a, b = Nodo(7), Nodo(7)
a.vecinos.append(b)
b.vecinos.append(a)
print(a.valor == b.valor, a is b)
```

## Solución recomendada

Usa un diccionario que asocie cada original con su copia. Esta clase no redefine la igualdad: las claves distinguen objetos distintos. Registra la copia antes de apilar el original, incluso si sus conexiones todavía están vacías. Al procesar un original, añade a su copia las copias de sus vecinos. Cada original alcanzable se apila una vez y cada entrada de su lista de vecinos genera exactamente una conexión. Si B vuelve a A, la entrada de A ya existe: se usa la misma copia en vez de crear otra. En las variantes puedes limpiar la lista de la raíz con `clear()` o visitar todas las copias con una pila y un conjunto, marcando al apilar para no aumentar dos veces un nodo.

```python
class Nodo:
    def __init__(self, valor):
        self.valor = valor
        self.vecinos = []

def clonar(inicio):
    if inicio is None:
        return None
    copias = {inicio: Nodo(inicio.valor)}
    pila = [inicio]
    while pila:
        actual = pila.pop()
        for vecino in actual.vecinos:
            if vecino not in copias:
                copias[vecino] = Nodo(vecino.valor)
                pila.append(vecino)
            copias[actual].vecinos.append(copias[vecino])
    return copias[inicio]

a, b = Nodo(7), Nodo(7)
a.vecinos.append(b)
b.vecinos.append(a)
c = clonar(a)
print(c is a, c.vecinos[0].vecinos[0] is c)
```

[Recorrido de la solución](../walkthroughs/clone-graph.json)

**Coste:** O(V + E) tiempo esperado por el diccionario y O(V + E) espacio de peor caso contando la copia; O(V) auxiliar si se excluye. V es el número de nodos alcanzables y E el total de entradas en sus listas de vecinos (una arista no dirigida suele aparecer dos veces). Con colisiones adversas el tiempo podría llegar a O(V·(V + E)).
