# Componer y consumir flujos perezosos

Tienes tres lecturas de temperatura: `0`, `2` y `4`. Quieres tomar solo la primera que esté por encima de cero y convertirla a décimas de grado. ¿Cuántas lecturas habrá que examinar para conseguirla?

La expresión generadora `(n * 10 for n in mediciones if n > 0)` reúne dos pasos: el generador primero comprueba `n > 0` y, solo si la lectura pasa el filtro, entrega `n * 10`. Se parece a una comprensión de lista, pero no construye la lista completa: examina las lecturas según se le piden resultados.

`islice(flujo, 1)` crea un iterador que entrega **como máximo un resultado de `flujo`**. El límite cuenta resultados, no lecturas de origen. Crear `muestra` no pide ninguno; `list(muestra)` sí la consume para formar una lista.

```python
from itertools import islice

mediciones = iter([0, 2, 4])
flujo = (n * 10 for n in mediciones if n > 0)
muestra = islice(flujo, 1)
resultado = list(muestra)
print(resultado)
print(list(flujo))
print(list(flujo))
```

[Recorrido paso a paso](../walkthroughs/funciones-datos-bajo-demanda-flujos-perezosos.json)

Para formar `[20]`, el generador examina `0` y lo descarta, luego examina `2` y entrega `20`. Al alcanzar el límite, `islice` señala el fin de la muestra sin pedir otro valor a `flujo`: `list(muestra)` termina, pero `4` queda sin leer. La primera llamada a `list(flujo)` retoma **ese mismo generador** y obtiene `[40]`. La segunda devuelve `[]`: el generador está agotado. Si empiezas con `list(flujo)`, no dejas nada para la muestra. Para repetir desde el principio necesitas crear otro generador a partir de un nuevo iterador de la lista original: llamar a `iter()` sobre un iterador existente no lo rebobina.

Una muestra vacía no te dice por sí sola cuánto se leyó. Con límite `0`, la muestra no pide nada y `next(mediciones, "fin")` todavía devuelve la primera lectura:

```python
from itertools import islice

mediciones = iter([0, -2])
flujo = (n * 10 for n in mediciones if n > 0)
print(list(islice(flujo, 0)))   # []
print(next(mediciones, "fin"))  # 0
```

Con límite `1` y las mismas lecturas, el generador examina las dos buscando un resultado. Ninguna pasa el filtro, así que la muestra también es `[]`, pero esta vez se agota el origen. El segundo argumento de `next()` es el valor que devuelve cuando el iterador ya no tiene datos:

```python
from itertools import islice

mediciones = iter([0, -2])
flujo = (n * 10 for n in mediciones if n > 0)
print(list(islice(flujo, 1)))   # []
print(next(mediciones, "fin"))  # fin
```
