# Rotate Image

Si giras un mosaico de 3 × 3 un cuarto de vuelta hacia la derecha, la casilla del centro del borde superior pasa al centro del borde derecho. Si numeras desde cero, sale de `(0, 1)` y llega a `(1, 2)`. En general, `(fila, columna)` pasa a `(columna, n - 1 - fila)`, donde `n` es el lado del cuadrado.

```python
n = 3
fila, columna = 0, 1
print((columna, n - 1 - fila))  # (1, 2)
```

Practica con [Rotate Image](https://leetcode.com/problems/rotate-image/). Trabajaremos con una matriz cuadrada de filas independientes: modificar una fila no modifica otras por alias. El reto es girar la matriz en el sitio, sin construir otro tablero.

## Transponer y revertir cada fila

Transponer es reflejar el tablero sobre la diagonal que va de arriba a la izquierda a abajo a la derecha. La casilla `(fila, columna)` intercambia su valor con `(columna, fila)`. Recorre solo las casillas por encima de esa diagonal, con `columna > fila`: si visitases también las de abajo, desharías los intercambios. Las celdas de la diagonal no cambian en esta fase. En la asignación múltiple, Python lee los dos valores del lado derecho antes de escribir en el lado izquierdo. Con dos asignaciones seguidas, la primera escritura podría borrar el valor que aún necesitas leer.

Tras la transposición, la casilla original `(fila, columna)` está en `(columna, fila)`. `reverse()` invierte cada fila en el sitio: un valor en la columna `fila` pasa a la columna `n - 1 - fila`. Las dos operaciones producen justo el destino del giro. En el ejemplo, primero se intercambian `2` y `3`; luego se invierten las filas `[1, 3]` y `[2, 4]`. `girar()` modifica `imagen`; no devuelve una matriz nueva.

```python
def girar(matriz):
    n = len(matriz)
    for fila in range(n):
        for columna in range(fila + 1, n):
            matriz[fila][columna], matriz[columna][fila] = (
                matriz[columna][fila], matriz[fila][columna]
            )
    for fila in matriz:
        fila.reverse()

imagen = [[1, 2], [3, 4]]
girar(imagen)
print(imagen)
```

[Recorrido: del reflejo al giro](../walkthroughs/rotate-image.json)

Para un tablero de lado `n`, tanto los intercambios como las inversiones recorren una cantidad cuadrática de celdas: tiempo Θ(n²) incluso en el mejor caso, pues el trabajo no depende de los valores. El espacio auxiliar es Θ(1) en el peor caso: solo guardamos índices y un número fijo de referencias a celdas. No se cuenta la matriz de entrada ni la impresión del ejemplo.

## Alternativa: copiar al destino

Si necesitas conservar la entrada, puedes escribir cada valor directamente en su posición final dentro de una matriz nueva. Es más directo y evita mutar la entrada, pero tarda Θ(n²) y materializa una salida de Θ(n²) celdas; sin contar esa salida, usa Θ(1) espacio auxiliar. No sirve como sustituto cuando se exige girar en el sitio.

```python
def giro_nuevo(matriz):
    n = len(matriz)
    nueva = [[0] * n for _ in range(n)]
    for f in range(n):
        for c in range(n):
            nueva[c][n - 1 - f] = matriz[f][c]
    return nueva

imagen = [[1, 2], [3, 4]]
print(giro_nuevo(imagen))
```

Para girar a la izquierda en el sitio, mantén la transposición y cambia el reflejo: intercambia la fila superior con la inferior, la segunda con la penúltima y así sucesivamente. Esto equivale a aplicar `reverse()` a la lista exterior, no a cada fila. Tras la transposición, `(columna, fila)` pasa a `(n - 1 - columna, fila)`.

Para copiar un tablero rectangular con `alto` filas y `ancho` columnas hacia la derecha, la salida tiene `ancho` filas de longitud `alto`. La nueva columna es `alto - 1 - fila`: se calcula con el número de filas de la entrada.
