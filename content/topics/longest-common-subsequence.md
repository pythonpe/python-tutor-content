# Longest Common Subsequence

Dos registros de un ensayo contienen las notas `"acb"` y `"ab"`. Puedes borrar notas de cada registro, pero no cambiar su orden. ¿Cuál es la mayor cantidad de notas que puedes conservar para que ambos registros queden iguales? Aquí puedes conservar `"ab"`: no aparece junto en el primer registro, pero sus letras sí aparecen en ese orden. Eso es una **subsecuencia**, no necesariamente un tramo contiguo. El reto pide la longitud, no las letras elegidas. [Problema original en LeetCode](https://leetcode.com/problems/longest-common-subsequence/).

```python
primero, segundo = "acb", "ab"
comun = primero[0] + primero[2]
print(comun == segundo, len(comun))  # True 2
```

Dos es el máximo en este ejemplo porque el segundo registro solo tiene dos notas. En general, un registro corto no tiene por qué ser subsecuencia del largo: `"ba"` no se puede obtener de `"ab"` sin cambiar el orden.

## Solución recomendada: una tabla de prefijos

Un prefijo son las primeras letras de una cadena. Guarda en `tabla[i][j]` la longitud óptima para los prefijos `a[:i]` y `b[:j]`. Los índices `i` y `j` indican cuántas letras incluyes, no dónde está la última: las últimas letras se leen con `a[i - 1]` y `b[j - 1]`. La fila y la columna `0` valen cero porque uno de los prefijos está vacío. El código no necesita construir los prefijos como cadenas.

- **Si las últimas letras coinciden**, puedes añadir esa letra a una solución de los dos prefijos anteriores: `tabla[i - 1][j - 1] + 1`. No puedes mejorar ese valor: si quitas la última letra de cualquier subsecuencia común no vacía, lo que queda cabe en ambos prefijos anteriores, pues se escogió antes de la última posición usada en cada cadena.
- **Si son distintas**, no puedes usar ambas posiciones finales: si se usaran las dos, tendrían que corresponder a la misma última letra de la subsecuencia. Al menos una se descarta. Mira el mejor resultado sin la última de `a` (arriba) y sin la última de `b` (izquierda); cualquiera sigue siendo válido en los prefijos actuales, así que toma el mayor.

Avanza por filas de arriba abajo y, dentro de cada una, de izquierda a derecha. Así ya conoces la diagonal anterior, el valor de arriba y el de la izquierda. La última celda compara las dos cadenas completas.

```python
def longitud_comun(a, b):
    tabla = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                tabla[i][j] = tabla[i - 1][j - 1] + 1
            else:
                tabla[i][j] = max(tabla[i - 1][j], tabla[i][j - 1])
    return tabla[-1][-1]

print(longitud_comun("ab", "ac"))
```

[Recorre la tabla de prefijos](../walkthroughs/longest-common-subsequence.json)

Para `"ab"` y `"ac"`, la primera coincidencia, `"a"` con `"a"`, suma uno a la diagonal vacía. Al comparar `"a"` con `"ac"`, se conserva el 1 de la izquierda. Al comparar `"ab"` con `"a"`, se conserva el 1 de arriba. Al comparar las cadenas completas, `"b"` y `"c"` no coinciden: ambos vecinos valen 1 y el máximo sigue siendo 1. La función devuelve ese número y luego `print()` lo muestra. Si cambias `"ac"` por `"ab"`, la última comparación sí coincide: toma el 1 de la diagonal, que corresponde a `"a"` y `"a"`, y añade 1 por la `"b"` para obtener 2.

Si `m` y `n` son las longitudes de `a` y `b`, el tiempo y el espacio auxiliar son Θ((m + 1)(n + 1)) en el modelo de coste constante por operación y celda (Θ(mn) si ambas cadenas son no vacías). Se inicializa toda la tabla y se visita cada celda interior: son cotas de peor caso que también se alcanzan con cualquier par de cadenas de esos tamaños, no promedios.

## Alternativa: dos filas

Solo necesitas la fila anterior y la fila en construcción. En cada cálculo, `anterior[j - 1]` es la diagonal, `anterior[j]` es arriba y `actual[j - 1]` es la izquierda. Como el problema es simétrico, puedes usar la cadena más corta para las columnas.

```python
def longitud_comun_dos_filas(a, b):
    if len(a) < len(b):
        a, b = b, a
    if not b:
        return 0
    anterior = [0] * (len(b) + 1)
    for letra_a in a:
        actual = [0] * (len(b) + 1)
        for j, letra_b in enumerate(b, start=1):
            if letra_a == letra_b:
                actual[j] = anterior[j - 1] + 1
            else:
                actual[j] = max(anterior[j], actual[j - 1])
        anterior = actual
    return anterior[-1]

print(longitud_comun_dos_filas("ab", "ac"))  # 1
```

El espacio auxiliar baja a Θ(min(m, n) + 1). Con cadenas no vacías el tiempo sigue siendo Θ(mn) en el peor caso y para cualquier par de esos tamaños; si alguna está vacía, la función devuelve cero en tiempo constante. A cambio, ya no tienes todas las filas para seguir las decisiones hacia atrás si luego necesitas recuperar una subsecuencia.

## Dos cambios para practicar

Para comparar dos listas de etiquetas sin distinguir mayúsculas, una etiqueta ocupa una sola posición, aunque tenga varias letras. Puedes crear listas nuevas con `[etiqueta.lower() for etiqueta in lista]` y aplicar la misma tabla sobre esas listas: indexar ahora obtiene una etiqueta completa. Por ejemplo, al normalizar `["Sol"]` y `["SOL", "mar"]` obtienes `["sol"]` y `["sol", "mar"]`. `longitud_comun(["sol"], ["sol", "mar"])` devuelve 1: se conserva una etiqueta, no tres letras. No unas las etiquetas en una cadena, pues eso permitiría emparejar fragmentos. En ambos ejercicios se comprueba el resultado, no si llamaste a la función auxiliar.

Para calcular cuántos borrados igualan dos cadenas, conserva en ambas una subsecuencia común. Si su longitud es `k`, borras `len(a) - k` letras de la primera y `len(b) - k` de la segunda. Cuanto mayor sea `k`, menos borrados haces en total. Por ejemplo, `"cab"` y `"ad"` conservan `"a"`: borras dos letras de la primera y una de la segunda. No cuentas sustituciones ni inserciones.
