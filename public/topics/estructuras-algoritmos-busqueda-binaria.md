# Búsqueda binaria en secuencias ordenadas

Buscas el código 12 en una lista ordenada de menor a mayor: `[4, 8, 15, 16]`. Si miras el 8, ya sabes que ni ese valor ni los de su izquierda pueden ser 12. Todavía no sabes si el 12 está a la derecha, pero ese es el único lado que vale la pena revisar.

## Qué índices quedan por revisar

El **intervalo de búsqueda** va de `izquierda` a `derecha`, ambos índices incluidos. Al principio abarca toda la lista: desde `0` hasta `len(numeros) - 1`. En cada vuelta, `(izquierda + derecha) // 2` calcula el índice `medio`. Si hay dos posiciones centrales, elige la de menor índice. Luego `numeros[medio]` lee el valor de esa posición.

- Si el valor coincide con `objetivo`, `return medio` termina la llamada y devuelve el índice, no el valor.
- Si el valor es menor que `objetivo`, `izquierda` pasa a `medio + 1`. Si es mayor, `derecha` pasa a `medio - 1`. El índice `medio` sale del intervalo en ambos casos: ya lo comprobaste.

Si los límites son iguales, queda un índice y hay que revisarlo. Cuando `izquierda > derecha`, no queda ninguno: el bucle termina y la función devuelve `-1`. Una lista vacía ya empieza con los límites cruzados (`0` y `-1`), así que no se intenta leer ningún elemento.

```python
def buscar(numeros, objetivo):
    izquierda, derecha = 0, len(numeros) - 1
    while izquierda <= derecha:
        medio = (izquierda + derecha) // 2
        valor = numeros[medio]
        if valor == objetivo:
            return medio
        if valor < objetivo:
            izquierda = medio + 1
        else:
            derecha = medio - 1
    return -1

codigos = [4, 8, 15, 16]
print(buscar(codigos, 12))
```

[Recorrido del intervalo](../walkthroughs/estructuras-algoritmos-busqueda-binaria.json)

Para el 12, se examinan los valores 8 y 15. Tras la segunda vuelta, `izquierda` queda en `2` y `derecha` en `1`, así que `print()` muestra `-1`. Si cambias el objetivo a 16, la búsqueda llega al intervalo de un solo índice, `3` a `3`. Allí encuentra el 16 y `print()` muestra `3`.

> [!TIP]
> Si la función devuelve `-1`, no lo uses como índice de la lista: `codigos[-1]` vale `16`, el último elemento, no el código que buscabas. Comprueba el resultado antes de indexar.

En cada vuelta sin coincidencia queda como máximo la mitad del intervalo. Por eso la búsqueda en una lista ya ordenada hace O(log n) comparaciones en el peor caso. Si primero tienes que ordenar la lista, cuenta ese trabajo aparte.

## Buscar con `bisect_left()`

Con valores repetidos, `buscar()` devuelve una coincidencia, no necesariamente la primera. `bisect_left()` ofrece otra regla: devuelve el índice donde podrías insertar el objetivo sin romper el orden, antes de cualquier coincidencia. No modifica la lista.

Un índice de inserción no demuestra que el objetivo exista. Al buscar el 12, `bisect_left()` devuelve `2`, pero `codigos[2]` vale `15`. Al buscar un valor mayor que todos, devuelve `len(codigos)`, que no es un índice que puedas leer. En `buscar_con_bisect()`, Python comprueba primero el límite; si falla, `and` no evalúa `numeros[indice] == objetivo`.

```python
from bisect import bisect_left

def buscar_con_bisect(numeros, objetivo):
    indice = bisect_left(numeros, objetivo)
    if indice < len(numeros) and numeros[indice] == objetivo:
        return indice
    return -1

codigos = [4, 8, 15, 16]
print(bisect_left(codigos, 12))        # 2: índice de inserción
print(buscar_con_bisect(codigos, 12))  # -1: no hay coincidencia
print(buscar_con_bisect(codigos, 15))  # 2: índice de la coincidencia
print(buscar_con_bisect(codigos, 17))  # -1: el índice de inserción es 4
```
