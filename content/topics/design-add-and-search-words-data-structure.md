# Design Add and Search Words Data Structure

[Problema original en LeetCode](https://leetcode.com/problems/design-add-and-search-words-data-structure/)

Una consulta como `".al"` representa cadenas de tres letras que acaban en `"al"`. El punto sustituye **exactamente una letra**: no acepta `"al"` ni `"opal"`. El ejemplo compara cada posición y primero comprueba que las longitudes coincidan.

```python
def coincide(patron, palabra):
    return len(patron) == len(palabra) and all(
        p == "." or p == letra for p, letra in zip(patron, palabra)
    )

print(coincide(".al", "sal"), coincide(".al", "al"))
```

## Solución recomendada

Para buscar entre muchas palabras, no queremos cotejar todas una a una: en cada posición el trie ya reúne las que comparten lo leído. Guardamos palabras como antes. `visitar(nodo, i)` pregunta si existe una continuación que coincida con lo que queda desde la posición `i`. Un literal solo puede avanzar al hijo de esa letra; un punto prueba cada hijo en profundidad hasta encontrar uno que funcione. Cada avance consume un símbolo y baja un nivel. Cuando no quedan símbolos, solo la marca terminal da una coincidencia. Estas reglas cubren todas las continuaciones permitidas y no aceptan ninguna que no coincida.

Insertar `m` letras tarda `O(m)` esperado y amortizado, y puede crear hasta `m` nodos. El trie ocupa `O(N)` espacio para `N` nodos. Para un patrón de longitud `p`, la búsqueda cuesta `O(V)` esperado, donde `V` cuenta llamadas visitadas, incluidas las que devuelven `False`. En el peor caso `V ≤ N`: cada nodo tiene un solo camino desde la raíz y se visita a lo sumo una vez. Una cota más informativa es `V ≤ 1 + p·Aʷ`, con `A` letras posibles y `w` puntos; un patrón sin puntos sigue un solo camino. Con el alfabeto fijo original, las operaciones por hijo están acotadas aun con colisiones. La pila usa `O(p + 1)` espacio en el peor caso; en Python, esta versión presupone patrones que caben en el límite de recursión.

```python
class Nodo:
    def __init__(self):
        self.hijos = {}
        self.terminal = False

class WordDictionary:
    def __init__(self):
        self.raiz = Nodo()

    def addWord(self, word):
        nodo = self.raiz
        for letra in word:
            if letra not in nodo.hijos:
                nodo.hijos[letra] = Nodo()
            nodo = nodo.hijos[letra]
        nodo.terminal = True

    def search(self, word):
        def visitar(nodo, i):
            if i == len(word):
                return nodo.terminal
            simbolo = word[i]
            if simbolo == ".":
                for hijo in nodo.hijos.values():
                    if visitar(hijo, i + 1):
                        return True
                return False
            hijo = nodo.hijos.get(simbolo)
            return hijo is not None and visitar(hijo, i + 1)

        return visitar(self.raiz, 0)

d = WordDictionary()
d.addWord("bar")
d.addWord("sal")
print(d.search(".al"), d.search(".a"))
```

[Recorrido](../walkthroughs/design-add-and-search-words-data-structure.json)

Si necesitas contar en vez de responder sí o no, acumula el aporte de cada rama en vez de retornar ante el primer acierto. Para aceptar un símbolo que represente un conjunto limitado, elige únicamente los hijos cuyas claves estén en ese conjunto; no cuentes dos veces una misma letra.
