# Iterables, iteradores y protocolo

Tienes dos lecturas guardadas y quieres pedirlas de una en una. La lista `numeros` es un **iterable**: con `iter(numeros)` obtienes un **iterador** nuevo, al que llamamos `cursor`. Todavía no has consumido ninguna lectura: la primera llamada a `next(cursor)` devuelve `4`.

El iterador recuerda cuál es el siguiente elemento. Si llamas a `iter()` sobre el propio iterador, como en `mismo = iter(cursor)`, Python devuelve el mismo objeto con la posición que ya tenía.

```python
numeros = [4, 8]
cursor = iter(numeros)
print(next(cursor))
mismo = iter(cursor)
print(next(mismo))
print(next(cursor, "fin"))
```

[Recorrido paso a paso](../walkthroughs/funciones-datos-bajo-demanda-protocolo-iteracion.json)

Después de devolver `4`, el iterador queda listo para devolver `8`. `iter(cursor)` devuelve ese mismo iterador; no vuelve al principio. Los nombres `cursor` y `mismo` se refieren al mismo objeto. Por eso `next(mismo)` devuelve `8` y, en la última línea, `next(cursor, "fin")` devuelve el valor por defecto: ya no queda otra lectura. `fin` no venía de la lista.

En cambio, si añades `print(next(iter(numeros)))` al final del bloque, se muestra `4` otra vez: le pediste a la **lista** un iterador nuevo. Consumir una lectura mueve el iterador, pero no borra el dato de la lista.

## Cómo se señala el final

Sin un valor por defecto, `next()` lanza `StopIteration` cuando el iterador está agotado. Con una sola lectura basta para verlo:

```python
cursor = iter([4])
print(next(cursor))
try:
    lectura = next(cursor)
except StopIteration:
    print("Se agotó el iterador")
```

La primera llamada muestra `4`. La segunda no devuelve un valor: Python salta al `except StopIteration` sin asignar nada a `lectura`. El bloque `except` imprime `Se agotó el iterador`. Si un dato vale `None`, `next()` sí lo devuelve; el valor por defecto solo se usa al agotarse el iterador.

```python
cursor = iter([None])
print(next(cursor, "fin"))  # None
print(next(cursor, "fin"))  # fin
```

Estas reglas forman el **protocolo de iteración**: se pide un iterador con `iter()` y se piden sus elementos con `next()`. Un bucle `for` sigue ese protocolo y termina normalmente cuando recibe `StopIteration`.

Para tomar como máximo dos datos, crea el iterador una sola vez y usa `for _ in range(2)` para hacer hasta dos intentos. Dentro del bucle, pon la llamada a `next(cursor)` en un `try` como el de arriba. Si se agota, usa `break` en el `except StopIteration`; si obtienes un valor, añádelo a la lista de resultados con `append()`. Así puedes guardar `None` cuando llega como dato.
