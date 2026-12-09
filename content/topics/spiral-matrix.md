# Spiral Matrix

Imagina que lees un panel desde la esquina superior izquierda. Empiezas hacia la derecha, sigues hacia abajo, vuelves hacia la izquierda y subes. Cuando terminas el borde exterior, repites con lo que queda dentro. Las coordenadas importan aunque dos celdas tengan el mismo valor. El código lee el borde superior de un panel rectangular no vacío, sin modificarlo. `range()` excluye el extremo final, por eso sumamos uno al último índice.

```python
panel = [[1, 2, 3], [4, 5, 6]]
izquierda, derecha = 0, 2
for columna in range(izquierda, derecha + 1):
    print(panel[0][columna])
```

[Problema original: Spiral Matrix](https://leetcode.com/problems/spiral-matrix/).

## Cuatro límites para lo que falta leer

`arriba`, `abajo`, `izquierda` y `derecha` son índices inclusivos: describen el rectángulo pendiente. Cuando lees la fila superior, avanzas `arriba` para que la esquina superior derecha no se lea de nuevo al bajar. El mismo principio se repite en cada lado: lee el borde restante y retíralo del rectángulo. Si el panel tiene una sola fila, el rango para bajar queda vacío. Antes de recorrer los bordes inferior e izquierdo, verifica ambos pares de límites: si se cruzaron, ya no hay celdas pendientes. Para caminar hacia atrás, `range(derecha, izquierda - 1, -1)` incluye `izquierda` y se detiene justo antes de `izquierda - 1`.

Al comenzar cada vuelta, el rectángulo pendiente contiene todas y solo las celdas no leídas. Cada borde que retiras añade esas coordenadas una sola vez y deja un rectángulo más pequeño; al cruzarse los límites, la lista está completa. En el panel de tres por tres, el primer borde añade `1, 2, 3`, el derecho añade `6, 9`, el inferior añade `8, 7` y el izquierdo añade `4`. Solo queda `5`, que se lee como borde superior de la siguiente vuelta.

```python
def espiral(tablero):
    arriba, abajo = 0, len(tablero) - 1
    izquierda, derecha = 0, len(tablero[0]) - 1
    salida = []
    while arriba <= abajo and izquierda <= derecha:
        for c in range(izquierda, derecha + 1):
            salida.append(tablero[arriba][c])
        arriba += 1
        for f in range(arriba, abajo + 1):
            salida.append(tablero[f][derecha])
        derecha -= 1
        if arriba <= abajo and izquierda <= derecha:
            for c in range(derecha, izquierda - 1, -1):
                salida.append(tablero[abajo][c])
            abajo -= 1
        if arriba <= abajo and izquierda <= derecha:
            for f in range(abajo, arriba - 1, -1):
                salida.append(tablero[f][izquierda])
            izquierda += 1
    return salida

panel = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
print(espiral(panel))
```

[Recorrido paso a paso](../walkthroughs/spiral-matrix.json)

Si `m` es el número de filas y `n` el de columnas, se añaden `m × n` valores. El tiempo total es Θ(mn), incluso en el peor caso, con coste amortizado constante por `append()`: algunas inserciones redimensionan la lista, pero juntas cuestan tiempo lineal. La lista devuelta ocupa Θ(mn); sin contar esa salida, el algoritmo conserva solo un número fijo de índices, Θ(1) de espacio auxiliar.

Para leer solo el perímetro puedes detenerte tras la primera vuelta. Para empezar hacia abajo y obtener la espiral antihoraria, cambia el orden: borde izquierdo hacia abajo, inferior hacia la derecha, derecho hacia arriba y superior hacia la izquierda. Retira cada borde antes del siguiente y conserva las comprobaciones de rectángulo vacío.
