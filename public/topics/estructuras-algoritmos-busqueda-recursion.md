# Recursión y memoización

Buscas la primera tarjeta con la letra A en una fila. Si la tarjeta que miras no tiene esa letra, la pregunta no cambia: «¿Dónde está la primera A entre las tarjetas que faltan?». Lo que cambia es dónde empiezas a mirar.

## Reducir el problema y devolver la respuesta

`buscar_desde()` empieza en el índice `0` si no le das otro índice. Si le das uno, usa un entero entre `0` y `len(tarjetas)`, incluidos. Si encuentra la letra, devuelve el índice, no la letra. Si llega a `len(tarjetas)`, ya no queda nada que mirar y devuelve `-1`. Son los **casos base**: la llamada sabe qué devolver sin hacer otra llamada.

Si ninguna de esas dos condiciones se cumple, `indice + 1` deja una tarjeta menos por revisar. Esa es la **reducción del problema**. La función se llama a sí misma para resolver lo que queda: eso es **recursión**. El `return` delante de la llamada hace que la llamada actual espere su resultado y lo devuelva a quien la llamó.

```python
def buscar_desde(tarjetas, objetivo, indice=0):
    if indice == len(tarjetas):
        return -1
    if tarjetas[indice] == objetivo:
        return indice
    return buscar_desde(tarjetas, objetivo, indice + 1)

print(buscar_desde(["B", "A", "A"], "A"))  # 1
print(buscar_desde(["A"], "A"))            # 0
print(buscar_desde(["A"], "X"))            # -1
print(buscar_desde([], "A"))               # -1
```

En la primera búsqueda, la llamada con índice `0` queda pendiente. La llamada con índice `1` encuentra la A y devuelve `1`; la anterior recibe ese `1` y lo devuelve sin mirar la última tarjeta. Si buscas la X en `["A"]`, la llamada con índice `1` detecta que ya no quedan tarjetas y devuelve `-1`. La llamada con índice `0` devuelve el mismo `-1`, y entonces `print()` lo muestra. Con `[]`, la primera llamada ya está en ese caso base.

> [!TIP]
> Prueba la lista vacía. Si lees `tarjetas[indice]` antes de comprobar si quedan tarjetas, Python lanza `IndexError` en vez de devolver `-1`.

Esta búsqueda recursiva sirve para seguir las llamadas y retornos. Revisa las tarjetas una por una; no descarta mitades como la búsqueda binaria.

## Cuando dos llamadas piden el mismo resultado

Puedes subir una escalera dando pasos de uno o dos escalones. Si el último paso es de uno, vienes del escalón anterior; si es de dos, vienes de dos escalones atrás. Los dos grupos no se mezclan. Para `n` escalones, suma las formas de llegar a `n - 1` y a `n - 2`.

Aquí `n` es un entero no negativo. Para cero escalones hay una forma de llegar: no dar ningún paso. Para uno hay una forma: dar un paso de uno. Esos dos casos base devuelven `1` sin otra llamada.

```python
def caminos(n):
    if n <= 1:
        return 1
    return caminos(n - 1) + caminos(n - 2)

print(caminos(3))
```

Se imprime `3`: las secuencias de pasos son 1–1–1, 1–2 y 2–1. Python calcula primero `caminos(2)`: recibe `1` de `caminos(1)` y `1` de `caminos(0)`, suma y devuelve `2`. Solo entonces la llamada con `n = 3` pide su segundo sumando, `caminos(1)`. El cuerpo vuelve a ejecutarse para calcular un `1` que ya había obtenido. A diferencia de la búsqueda anterior, dos ramas piden aquí el mismo subproblema.

La **memoización** guarda un resultado asociado a sus argumentos para reutilizarlo. `@cache` envuelve `caminos()`: si no hay un valor para ese `n`, ejecuta el cuerpo y guarda lo que devuelve; si lo hay, devuelve el valor guardado sin entrar al cuerpo. Las llamadas recursivas siguen siendo las mismas que en la primera versión cuando se ejecuta el cuerpo; la caché decide si hace falta ejecutarlo.

```python
from functools import cache

@cache
def caminos(n):
    if n <= 1:
        return 1
    return caminos(n - 1) + caminos(n - 2)

print(caminos(3))
```

[Recorrido de la memoización](../walkthroughs/estructuras-algoritmos-busqueda-recursion.json)

Se sigue imprimiendo `3`. Sin caché, el cuerpo se ejecuta cinco veces. Con la caché recién creada, se ejecuta cuatro: la segunda petición de `caminos(1)` reutiliza el `1` que se guardó al terminar el caso base. Puedes añadir `print(caminos.cache_info().hits)` al final del segundo ejemplo: esa línea muestra `1`, el número de peticiones resueltas con un valor guardado.

La caché conserva resultados en memoria. Evita repetir ese trabajo, pero no sustituye los casos base ni elimina las llamadas pendientes al resolver el problema por primera vez.
