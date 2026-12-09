# Set Matrix Zeroes

En un panel de mediciones, un cero indica que hay que apagar toda su fila y su columna. Solo cuentan los ceros que estaban al principio. Si al recorrer el panel apagas líneas de inmediato, puedes confundir un cero nuevo con una señal inicial. Para separar las fases, este ejemplo registra primero las coordenadas afectadas en dos listas y solo después cambia el panel.

```python
panel = [[1, 0], [3, 4]]
filas = [False, False]
columnas = [False, False]
for f in range(2):
    for c in range(2):
        if panel[f][c] == 0:
            filas[f] = columnas[c] = True
for f in range(2):
    for c in range(2):
        if filas[f] or columnas[c]:
            panel[f][c] = 0
print(panel)
```

[Problema original: Set Matrix Zeroes](https://leetcode.com/problems/set-matrix-zeroes/).

## Guarda las marcas en el propio tablero

Trabajamos sobre una matriz rectangular no vacía, con al menos una columna y filas independientes. En lugar de las listas del ejemplo, usa la primera columna para marcar filas y la primera fila para marcar columnas. Son celdas que ya existen. Antes de usarlas, guarda dos booleanos que indiquen si cada uno de esos bordes tenía un cero original. `0 in matriz[0]` examina la primera fila; `any()` se detiene cuando encuentra una fila cuyo primer valor es cero. Un solo indicador en la esquina superior izquierda no distinguiría los dos bordes.

1. Revisa el interior, es decir, las posiciones con `f >= 1` y `c >= 1`. Por cada cero, escribe una marca en `(f, 0)` y otra en `(0, c)`. No escribas en el interior durante esta fase. Un cero que ya estaba en el borde queda allí y sirve directamente de marca para la columna o fila correspondiente.
2. Recorre el interior de nuevo. Una celda pasa a cero si cualquiera de sus dos marcas es cero. En esta fase no toques los bordes: sus marcas todavía se consultan. Como las marcas se apoyan solo en ceros originales, ningún cero recién escrito propaga el cambio.
3. Procesa la primera fila y la primera columna con los booleanos iniciales. En el ejemplo, el cero superior obliga a borrar la primera fila, pero no a borrar toda la primera columna. El `7` se conserva aunque el `4` de encima se haya convertido en marca.

```python
def poner_ceros(matriz):
    m, n = len(matriz), len(matriz[0])
    fila_cero = 0 in matriz[0]
    columna_cero = any(fila[0] == 0 for fila in matriz)
    for f in range(1, m):
        for c in range(1, n):
            if matriz[f][c] == 0:
                matriz[f][0] = matriz[0][c] = 0
    for f in range(1, m):
        for c in range(1, n):
            if matriz[f][0] == 0 or matriz[0][c] == 0:
                matriz[f][c] = 0
    if fila_cero:
        for c in range(n):
            matriz[0][c] = 0
    if columna_cero:
        for f in range(m):
            matriz[f][0] = 0

panel = [[1, 2, 0], [4, 0, 6], [7, 8, 9]]
poner_ceros(panel)
print(panel)
```

[Recorrido paso a paso](../walkthroughs/set-matrix-zeroes.json)

Para `m` filas y `n` columnas, ambos barridos interiores y el trabajo sobre los bordes suman Θ(mn) en el peor caso; incluso sin ceros se examinan las celdas interiores y se buscan ceros en los bordes. El espacio auxiliar es Θ(1) en el peor caso: no se construyen listas de marcas ni una matriz de salida. Las dos listas del ejemplo básico se generalizan a Θ(m + n) de espacio: son más fáciles de inspeccionar y se pueden cambiar para marcar otro valor, con lógica separada del dato que se escribe.

Para obtener un reporte de filas y columnas en vez de modificar el panel, conserva las listas de marcas y usa sus índices verdaderos en orden. Y si quieres apagar solo columnas cuando una lectura alcanza un umbral, basta una lista de marcas para las columnas: primero identifica cuáles cumplen la condición, luego haz todas las escrituras.
