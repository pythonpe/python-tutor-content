# Word Search II

[Problema original en LeetCode](https://leetcode.com/problems/word-search-ii/)

En un tablero, cada paso toma una celda vecina horizontal o vertical. Una celda no puede repetirse dentro del mismo camino. En la fila `s o l`, las tres primeras coordenadas del ejemplo forman `"sol"`; intentar formar `"sos"` de la misma manera regresa a la primera celda, algo prohibido. Este ejemplo comprueba dos caminos ya propuestos; la solución deberá encontrarlos sin recibir sus coordenadas.

```python
tablero = [["s", "o", "l"]]
for camino in [[(0, 0), (0, 1), (0, 2)], [(0, 0), (0, 1), (0, 0)]]:
    letras = "".join(tablero[f][c] for f, c in camino)
    vecinos = all(abs(f - nf) + abs(c - nc) == 1
                  for (f, c), (nf, nc) in zip(camino, camino[1:]))
    print(letras, vecinos and len(camino) == len(set(camino)))
```

## Solución recomendada

Construimos un trie y guardamos la palabra completa en su nodo terminal en lugar de un booleano. Desde cada celda, `explorar()` intenta avanzar a la vez en el tablero y en el trie. El nodo padre representa las letras del camino antes de entrar a la celda actual; si falta el hijo de esa letra, ninguna palabra puede prolongar ese camino. La marca `"#"` (ajena al alfabeto) bloquea la celda hasta regresar de sus vecinos. Restaurarla permite reutilizarla en otros caminos. Al encontrar una palabra, vaciamos solo su marca para impedir duplicados: sus hijos siguen disponibles para buscar palabras más largas. Cada palabra emitida tiene un camino válido y cualquier camino válido sigue disponible hasta localizar su palabra, porque no borramos hijos.

Sean `R` y `C` las dimensiones de un tablero no vacío, `S` la suma de longitudes de las palabras y `D = min(R·C, L)`, con `L` la longitud máxima de una palabra (cero si no hay palabras). Construir cuesta `O(1 + S)` esperado y amortizado. Desde cada inicio hay hasta cuatro primeros movimientos y, después, hasta tres opciones por paso, porque volver a la celda anterior está prohibido; la profundidad útil no supera `D` y solo se comprueba una capa de vecinos adicional. Por tanto, `O(S + R·C·3ᴰ)` es una cota de peor caso sobre tableros y palabras, con coste unitario esperado por acceso a diccionarios (también acotado con el alfabeto fijo de la tarea). La poda por prefijo puede reducir mucho los caminos reales, pero no garantiza tiempo polinómico. El espacio auxiliar es `O(1 + S + D)`, sin contar el tablero ni las `K` referencias de salida. El tablero queda restaurado al terminar; la recursión requiere que la profundidad quepa en Python.

```python
class Nodo:
    def __init__(self):
        self.hijos = {}
        self.palabra = None


class Solution:
    def findWords(self, board, words):
        raiz = Nodo()
        for palabra in words:
            nodo = raiz
            for letra in palabra:
                if letra not in nodo.hijos:
                    nodo.hijos[letra] = Nodo()
                nodo = nodo.hijos[letra]
            nodo.palabra = palabra

        filas, columnas = len(board), len(board[0])
        direcciones = ((0, 1), (1, 0), (0, -1), (-1, 0))
        halladas = []

        def explorar(f, c, padre):
            letra = board[f][c]
            nodo = padre.hijos.get(letra)
            if nodo is None:
                return
            if nodo.palabra is not None:
                halladas.append(nodo.palabra)
                nodo.palabra = None

            board[f][c] = '#'
            for df, dc in direcciones:
                nf, nc = f + df, c + dc
                if 0 <= nf < filas and 0 <= nc < columnas:
                    if board[nf][nc] != '#':
                        explorar(nf, nc, nodo)
            board[f][c] = letra

        for f in range(filas):
            for c in range(columnas):
                explorar(f, c, raiz)
        return halladas

tablero = [["s", "o", "l"], ["x", "a", "x"]]
print(sorted(Solution().findWords(tablero, ["so", "sol", "sos", "sal"])))
```

[Recorrido](../walkthroughs/word-search-ii.json)

Los ejercicios proporcionan `existe()`, una búsqueda de una sola palabra que marca las coordenadas en un conjunto y las quita al regresar. En vez de podar con el trie, poda si la letra no coincide con `palabra[i]`. Esto repite trabajo si muchas palabras comparten prefijo, pero permite variar las reglas del tablero sin tocar la búsqueda interna. La tupla de direcciones usa pares `(cambio de fila, cambio de columna)`.
