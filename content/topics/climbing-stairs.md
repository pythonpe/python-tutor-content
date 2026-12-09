# Climbing Stairs

Si solo puedes avanzar uno o dos peldaños a la vez, hay tres formas de subir una escalera de tres peldaños. Los saltos `1, 2` y `2, 1` cuentan por separado: llegan al mismo sitio, pero pisan peldaños distintos.

```python
rutas = [(1, 1, 1), (1, 2), (2, 1)]
print(len(rutas))  # 3
```

[Problema original en LeetCode](https://leetcode.com/problems/climbing-stairs/).

## Solución recomendada: contar por peldaño

En vez de guardar las rutas, guarda cuántas llegan a cada peldaño. Ese conteo es el **estado**. Antes de subir hay una sola forma de estar en el suelo: no dar ningún paso. También hay una sola forma de llegar al peldaño 1.

Para llegar al peldaño `i`, el último salto viene de `i - 1` o de `i - 2`. Añadir ese salto a cada ruta que llega a uno de esos dos puntos da una ruta válida; ninguna se cuenta dos veces, porque los dos grupos tienen distinto último salto. Por eso se suman los conteos. Solo hacen falta los dos últimos: el lado derecho de la asignación múltiple se evalúa antes de mover los valores al lado izquierdo.

```python
def contar_rutas(n):
    if n == 0:
        return 1
    dos_atras, uno_atras = 1, 1
    for i in range(2, n + 1):
        dos_atras, uno_atras = uno_atras, dos_atras + uno_atras
    return uno_atras

print(contar_rutas(4))
```

[Recorrer el conteo para cuatro peldaños](../walkthroughs/climbing-stairs.json)

Al empezar la vuelta de `i`, `dos_atras` cuenta las rutas a `i - 2` y `uno_atras` las rutas a `i - 1`. Al terminar, el antiguo `uno_atras` queda a la izquierda y el conteo nuevo a la derecha. Para cuatro peldaños, los pares pasan de `(1, 1)` a `(1, 2)`, `(2, 3)` y `(3, 5)`. El último conteo es el que devuelve la función.

Para `n` peldaños, el peor caso es **O(n)** operaciones y **O(1)** enteros auxiliares. Este análisis trata las sumas como operaciones de coste fijo, apropiado para los tamaños del problema. Sin ese límite, los conteos crecen y los enteros de Python necesitan cada vez más bits.

## Alternativa: guardar todos los conteos

La tabla permite consultar cualquier peldaño después de llenarla. A cambio, usa **O(n)** enteros auxiliares en vez de dos; el número de sumas sigue siendo lineal.

```python
def tabla_rutas(n):
    rutas = [1] * (n + 1)
    for i in range(2, n + 1):
        rutas[i] = rutas[i - 1] + rutas[i - 2]
    return rutas

print(tabla_rutas(4)[-1])  # 5
```

Para adaptar la tabla a peldaños cerrados, escribe cero en las posiciones a las que no se puede llegar. Si permites saltos de tamaño arbitrario, suma el conteo de cada origen válido; no leas la tabla si el índice del origen sería negativo, porque Python lo interpretaría desde el final de la lista.
