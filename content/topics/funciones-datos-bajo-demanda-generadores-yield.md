# Generadores y procesamiento incremental

De la lista `[1, 2, 4]` quieres pedir el primer número par y dejar el resto para después. Como `pares()` contiene `yield`, es una **función generadora**: al llamarla obtienes un **generador**, un iterador que en este caso todavía no ha examinado ningún número. Su cuerpo empieza a ejecutarse con la primera petición de `next()`.

```python
def pares(numeros):
    for numero in numeros:
        if numero % 2 == 0:
            yield numero

cursor = pares([1, 2, 4])
print(next(cursor))
print(next(cursor))
print(next(cursor, "fin"))
```

[Recorrido paso a paso](../walkthroughs/funciones-datos-bajo-demanda-generadores-yield.json)

La primera petición examina `1`. Como el `if` da `False`, el bucle sigue en esa misma petición hasta llegar a `2`. `yield numero` entrega `2` y suspende el cuerpo de la función: `numero` conserva su valor y el `4` sigue sin examinarse. Quien llama recupera el control y `print()` muestra `2`.

La segunda petición reanuda el cuerpo justo después del `yield`, no desde el comienzo de la función. El bucle llega a `4`, lo entrega y vuelve a suspenderse. La tercera petición lo reanuda una vez más. Ahora el bucle termina sin otro `yield` y el generador queda agotado. `next(cursor, "fin")` devuelve el valor por defecto y `print()` muestra `fin`; ese texto no salió del generador. Sin el valor por defecto, esa tercera petición lanzaría `StopIteration`.

> [!TIP]
> Si solo necesitas el primer par, basta con una petición: puedes usar `2` sin examinar `4`. Y si vas a procesar los pares conforme llegan, no necesitas guardar una segunda lista con todos los resultados. La lista de entrada del ejemplo sí existe desde el comienzo.

## Entregar grupos pequeños

Cada `yield` entrega un valor; ese valor también puede ser una lista. Para agrupar datos de dos en dos, empieza con `grupo = []` y añade cada dato con `grupo.append(dato)`. Cuando `len(grupo) == 2`, entrega el grupo con `yield grupo`. En la línea siguiente, vuelve a hacer `grupo = []`: esa asignación ocurre al reanudar y no cambia la lista que ya recibió quien llamó. No uses `grupo.clear()`, porque eso vaciaría esa misma lista. Al salir del bucle, usa `if grupo:` para entregar el grupo parcial solo si no está vacío.
