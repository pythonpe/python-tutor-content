# Word Search

En una cuadrícula con `A B` arriba y `B C` abajo, puedes leer `ABC` moviéndote a la derecha y luego abajo. No puedes leer `ABBC`: las dos `B` están en diagonal. [Word Search](https://leetcode.com/problems/word-search/) pregunta si una palabra no vacía aparece siguiendo vecinos horizontales o verticales de una cuadrícula rectangular no vacía, sin pisar dos veces la misma casilla en una ruta. Las coordenadas empiezan en cero. Prueba cómo marcar y liberar una coordenada al abandonar una ruta:

```python
usadas = {(0, 0)}
vecina = (0, 1)
usadas.add(vecina)
print(vecina in usadas)  # True: no se puede volver a pisar.
usadas.remove(vecina)
print(vecina in usadas)  # False: otra ruta sí puede usarla.
```

## Solución recomendada

Prueba cada casilla como inicio. En `buscar(f, c, k)`, `k` es el índice de la letra que toca comparar. Primero comprueba los límites, luego descarta una casilla ya usada o de letra distinta. Si se acepta la última letra, devuelve `True`. Si faltan letras, añade la casilla a `usadas` y prueba los vecinos en orden: derecha, abajo, izquierda y arriba. Elimina la marca antes de volver, tanto si un vecino tiene éxito como si fallan todos. El recorrido sigue la búsqueda de `ABBC`. Luego cambia `ABBC` por `ABC`: debe aparecer `True`.

```python
def existe_palabra(tablero, palabra):
    filas, columnas = len(tablero), len(tablero[0])
    if len(palabra) > filas * columnas:
        return False
    usadas = set()
    vecinos = ((0, 1), (1, 0), (0, -1), (-1, 0))

    def buscar(f, c, k):
        if not (0 <= f < filas and 0 <= c < columnas):
            return False
        if (f, c) in usadas or tablero[f][c] != palabra[k]:
            return False
        if k == len(palabra) - 1:
            return True
        usadas.add((f, c))
        for df, dc in vecinos:
            if buscar(f + df, c + dc, k + 1):
                usadas.remove((f, c))
                return True
        usadas.remove((f, c))  # No se completó esta rama.
        return False

    for fila in range(filas):
        for columna in range(columnas):
            if buscar(fila, columna, 0):
                return True
    return False

print(existe_palabra([['A', 'B'], ['B', 'C']], 'ABBC'))  # False
```

[Recorrido de la solución](../walkthroughs/word-search.json)

**Por qué funciona.** Al comenzar una llamada, `usadas` contiene exactamente las casillas de las primeras `k` letras de esa ruta. Los filtros impiden saltar fuera, repetir una casilla o consumir una letra incorrecta. Si la palabra es posible, se prueba su inicio y cada siguiente paso válido, salvo que ya se haya encontrado otra ruta válida. Al volver de una rama, el conjunto vuelve a su estado anterior: no se confunde «ya usada aquí» con «probada antes en otra rama».

**Coste.** Con `F` filas, `C` columnas y `L` letras, se devuelve `False` inmediatamente si `L > F*C`. En otro caso, el tiempo está acotado por **O(F·C·3^(L−1))**: hasta cuatro opciones desde el inicio y hasta tres avances después, porque un vecino es la casilla anterior. Las comprobaciones fallidas añaden un factor constante. Esta es una cota de peor caso para el árbol de búsqueda, suponiendo coste esperado constante en las operaciones del conjunto de coordenadas; las podas y el primer éxito suelen reducir el trabajo. El espacio auxiliar es **O(L)** por las marcas y la pila; no se copia la cuadrícula.
