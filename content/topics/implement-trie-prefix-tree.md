# Implement Trie (Prefix Tree)

[Problema original en LeetCode](https://leetcode.com/problems/implement-trie-prefix-tree/)

Imagina que registras `"sol"` y te preguntan por `"so"`. Puedes seguir el camino `s → o`, pero eso no significa que `"so"` esté registrada. En un trie, cada nodo representa el prefijo que resulta de leer el camino desde la raíz; una marca indica si ese prefijo también es una palabra completa. En este modelo pequeño, el diccionario `hijos` contiene las letras que pueden seguir y `terminal` guarda la marca.

```python
sol = {"hijos": {}, "terminal": True}
so = {"hijos": {"l": sol}, "terminal": False}
s = {"hijos": {"o": so}, "terminal": False}
raiz = {"hijos": {"s": s}, "terminal": False}
nodo_so = raiz["hijos"]["s"]["hijos"]["o"]
print(nodo_so["terminal"])
print(nodo_so["hijos"]["l"]["terminal"])
```

## Solución recomendada

Cada nodo de `Trie` guarda sus hijos en un diccionario y empieza sin marca terminal. `insert()` comparte los nodos que ya existen y marca solo el nodo al que llega al consumir la última letra. `_seguir()` conserva este invariante: tras leer cierta cantidad de letras, el nodo actual representa exactamente ese prefijo. Si falta un hijo, tampoco puede existir una palabra que prolongue ese camino. Así, `startsWith()` solo exige que exista el camino, mientras que `search()` también exige un final marcado.

Para una cadena de longitud `m`, las tres operaciones tardan `O(m)` en tiempo esperado (accesos a diccionario esperados y creaciones amortizadas). El espacio auxiliar por llamada es `O(1)`, sin contar nodos nuevos; una inserción puede añadir hasta `m`. Si `S` es la suma de longitudes insertadas, el almacenamiento es `O(1 + S)` en el peor caso, y compartir prefijos puede reducirlo. Con el alfabeto fijo de 26 letras del problema, incluso un diccionario con colisiones solo contiene un número acotado de hijos, así que la cota lineal de tiempo también es de peor caso para ese alfabeto.

```python
class Nodo:
    def __init__(self):
        self.hijos = {}
        self.terminal = False

class Trie:
    def __init__(self):
        self.raiz = Nodo()

    def insert(self, word):
        nodo = self.raiz
        for letra in word:
            if letra not in nodo.hijos:
                nodo.hijos[letra] = Nodo()
            nodo = nodo.hijos[letra]
        nodo.terminal = True

    def _seguir(self, texto):
        nodo = self.raiz
        for letra in texto:
            nodo = nodo.hijos.get(letra)
            if nodo is None:
                return None
        return nodo

    def search(self, word):
        nodo = self._seguir(word)
        return nodo is not None and nodo.terminal

    def startsWith(self, prefix):
        return self._seguir(prefix) is not None

t = Trie()
t.insert("sol")
antes = t.search("so"), t.startsWith("so")
t.insert("so")
print(antes, t.search("so"), t.search("sol"))
```

[Recorrido](../walkthroughs/implement-trie-prefix-tree.json)

Para buscar varios prefijos de una misma consulta, no reinicies desde la raíz en cada posición: avanza una letra y consulta la marca. Un prefijo de longitud cero corresponde a la raíz. Si dos palabras comparten letras iniciales pero discrepan en la siguiente, ya no existe un hijo que ambas puedan seguir.
