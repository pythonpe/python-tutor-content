# Alien Dictionary

Un archivo conserva las palabras `ma`, `mz` y `az` en el orden de su diccionario, pero no conserva el alfabeto. Al comparar `ma` con `mz`, la primera letra coincide: la pista es que `a` va antes que `z`. Al comparar `mz` con `az`, la primera letra ya decide: `m` va antes que `a`, así que no se compara la segunda. Un alfabeto compatible es `maz`.

[Problema original en LeetCode](https://leetcode.com/problems/alien-dictionary/)

Este ejemplo extrae una sola pista. `zip()` termina al agotarse cualquiera de las palabras; `break` evita deducir reglas de las posiciones que quedan.

```python
for anterior, siguiente in zip("mz", "az"):
    if anterior != siguiente:
        print(anterior, "antes que", siguiente)
        break
# m antes que a
```

## Construir el orden con una cola

Cada letra observada es un nodo. Añade una arista dirigida `a → z` cuando una comparación exige que `a` vaya antes de `z`. Dos comparaciones pueden revelar la misma arista: guárdala y cuéntala una sola vez. No dejes fuera las letras sin aristas. Basta comparar palabras vecinas: si cada par está en orden, la transitividad del orden lexicográfico garantiza que toda la lista esté en orden.

Si todas las posiciones comparadas coinciden, no hay arista. En ese caso la palabra corta va primero: `ma` antes de `maz` es válido, pero `maz` antes de `ma` no se puede justificar con ningún alfabeto. Una pareja de palabras idénticas tampoco añade una arista. En Python, el `else` de un `for` se ejecuta solo si el bucle termina sin `break`: ahí se comprueba el prefijo.

El **grado de entrada** cuenta cuántas letras deben salir todavía antes que una letra dada, según las aristas directas pendientes. El algoritmo de Kahn empieza con las letras de grado cero. Al sacar una letra de la cola, descuenta su arista de cada destino y encola el destino justo cuando su grado llega a cero. Esto produce un **orden topológico**: cada arista apunta hacia una letra situada más adelante. Si hay varias letras listas, cualquiera sirve; la solución no tiene que ser única.

```python
from collections import deque


def alfabeto(palabras):
    grado = {letra: 0 for palabra in palabras for letra in palabra}
    vecinos = {letra: set() for letra in grado}

    for i in range(1, len(palabras)):
        anterior, siguiente = palabras[i - 1], palabras[i]
        for a, b in zip(anterior, siguiente):
            if a != b:
                if b not in vecinos[a]:
                    vecinos[a].add(b)
                    grado[b] += 1
                break
        else:
            if len(anterior) > len(siguiente):
                return ""

    listas = deque(letra for letra in grado if grado[letra] == 0)
    orden = []
    while listas:
        letra = listas.popleft()
        orden.append(letra)
        for destino in vecinos[letra]:
            grado[destino] -= 1
            if grado[destino] == 0:
                listas.append(destino)

    return "".join(orden) if len(orden) == len(grado) else ""


print(alfabeto(["ma", "mz", "az"]))  # maz
```

[Seguir el grafo, la cola y el orden](../walkthroughs/alien-dictionary.json)

Una letra encolada no tiene ningún requisito pendiente, así que emitirla nunca viola una arista. Si la cola se vacía y quedan letras sin emitir, cada una de ellas tiene al menos una arista entrante de otra letra pendiente. Si sigues esos orígenes hacia atrás, acabarás repitiendo una letra: hay un ciclo. Por ejemplo, `ma`, `za`, `mb` exige `m → z` y `z → m`. Por eso devolvemos `""` si no salen todas las letras, igual que en el caso del prefijo inválido.

Sean `P` la cantidad de palabras, `C` el total de caracteres, `V` las letras distintas y `E` las aristas distintas. Registrar las letras y comparar vecinas toma `O(P + C)` esperado: cada palabra limita el trabajo de la comparación con la siguiente y no se crean copias de las palabras. El recorrido cuesta `O(V + E)` esperado y el espacio auxiliar es `O(V + E)` en el peor caso, sin contar la entrada. El tiempo supone operaciones amortizadas de coste esperado constante en `dict` y `set`; no es una cota lineal garantizada para tablas hash de tamaño arbitrario bajo colisiones. Si el alfabeto se fija en 26 letras, `V` y `E` están acotados por constantes y el peor caso es `O(P + C)` respecto de la entrada.

## Dos cambios sobre el mismo algoritmo

En la primera práctica, conserva solo las pistas observadas, sin intentar ordenarlas. Que un par de palabras no añada ninguna pista no implica que sea inválido: solo falla si la palabra anterior contiene a la siguiente como prefijo propio. En la segunda práctica, la cola permite saber si el orden está determinado: si hay dos letras listas, elegir una u otra produce órdenes distintos en un grafo sin ciclos. Guarda ese empate, pero sigue procesando: si más tarde se agota la cola con letras pendientes, el diagnóstico correcto es «imposible», no «ambiguo».
