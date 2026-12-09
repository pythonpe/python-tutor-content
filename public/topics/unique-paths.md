# Unique Paths

En un plano cuadriculado, cada paso te lleva una casilla a la derecha o una hacia abajo. ¿Cuántas rutas distintas conectan la esquina superior izquierda con la inferior derecha? El orden de los pasos importa: doblar antes o después pasa por casillas distintas. Solo queremos contar las rutas, no guardarlas. [Problema original en LeetCode](https://leetcode.com/problems/unique-paths/).

En un plano de dos filas y tres columnas hay que bajar una vez y avanzar a la derecha dos veces. Podemos comprobar el conteo a mano:

```python
rutas = ["BDD", "DBD", "DDB"]  # B: bajar; D: derecha
print(len(rutas))  # 3
```

## Solución recomendada: tabla por filas

En `rutas[fila][columna]`, guarda cuántas rutas llegan a esa casilla desde el origen. En el origen hay una ruta vacía: ya estás allí. Las demás casillas de la primera fila solo se alcanzan desde la izquierda y las de la primera columna, desde arriba. Por eso ambos bordes valen 1.

Para llegar a una casilla interior, el último paso viene de arriba o de la izquierda. Toda ruta a uno de esos vecinos se puede extender con ese paso, y los dos grupos no se solapan porque sus últimos pasos son distintos. Así, sumar los dos conteos da todas las rutas, sin duplicar ninguna. Recorre las filas de arriba abajo y cada fila de izquierda a derecha: los dos vecinos ya estarán calculados cuando los necesites.

Imagina las filas `1  1  1` y `1  —  —`: los guiones indican casillas pendientes, aunque el código inicializa toda la tabla con unos. Los bucles empiezan en `1` porque la fila `0` y la columna `0` ya están resueltas. La comprensión crea una lista independiente por fila.

```python
def contar_rutas(filas, columnas):
    rutas = [[1] * columnas for _ in range(filas)]
    for fila in range(1, filas):
        for columna in range(1, columnas):
            rutas[fila][columna] = rutas[fila - 1][columna] + rutas[fila][columna - 1]
    return rutas[-1][-1]

print(contar_rutas(2, 3))
```

[Recorre la tabla de dos filas y tres columnas](../walkthroughs/unique-paths.json)

La función supone dimensiones positivas. En la fila inferior, la segunda casilla suma `1 + 1` y la tercera suma `1 + 2`. Si añadieras una tercera fila, su segunda casilla usaría el `2` de arriba, ya definitivo, y el `1` de su izquierda. El último valor de la última fila es el destino. Con una sola fila o columna no hay casillas interiores que actualizar: la respuesta sigue siendo 1.

Para `m` filas y `n` columnas, el tiempo es Θ(mn) y el espacio auxiliar Θ(mn) posiciones de tabla, incluso en el peor caso: la inicialización siempre llena la tabla, sin depender de ninguna distribución de entradas. Contamos cada suma como una operación; en Python, sumar enteros muy grandes cuesta más según sus bits.

## Alternativa: conservar solo una fila

Al actualizar `rutas[columna]`, esa posición todavía guarda el conteo de arriba. Su vecina izquierda ya guarda el conteo de la fila actual. El orden de izquierda a derecha conserva esa distinción. Puedes orientar el plano para que la fila almacenada tenga el menor número de casillas: intercambiar filas y columnas transforma cada bajada en un paso a la derecha, y viceversa, sin cambiar el conteo.

```python
def contar_rutas_en_fila(filas, columnas):
    alto, ancho = max(filas, columnas), min(filas, columnas)
    rutas = [1] * ancho
    for _ in range(1, alto):
        for columna in range(1, ancho):
            rutas[columna] += rutas[columna - 1]
    return rutas[-1]

print(contar_rutas_en_fila(2, 3))  # 3
```

Ahorras espacio: Θ(min(m, n)) posiciones auxiliares y O(mn) tiempo de peor caso en el mismo modelo. A cambio, ya no puedes consultar las filas anteriores al terminar, y una actualización en orden inverso leería el valor equivocado a la izquierda.

## Dos cambios para practicar

Si el mapa tiene casillas cerradas, sus conteos deben quedar en cero, incluso en los bordes. Puedes empezar con una tabla de ceros y asignar 1 solo al origen si está abierto. Para el resto, consulta al vecino de arriba solo si `fila > 0` y a la izquierda solo si `columna > 0`; sin esas condiciones Python leería desde el final de la lista.

Si las casillas tienen un coste, el estado puede guardar el menor coste para llegar, en lugar del número de rutas. Guarda el coste del origen en la primera casilla; en un borde, suma el coste actual al total del único vecino válido, sin compararlo con un cero ficticio. En el interior, suma el coste actual al menor de los dos totales vecinos.
