# Longest Increasing Subsequence

En `3, 1, 2, 2, 4` puedes conservar `1, 2, 4` sin cambiar el orden. No importa que queden huecos: una **subsecuencia** conserva posiciones en orden, pero no exige que sean consecutivas. No puedes conservar ambos doses en una subsecuencia estrictamente creciente.

```python
numeros = [3, 1, 2, 2, 4]
posiciones = [1, 2, 4]
elegidos = [numeros[i] for i in posiciones]
print(elegidos)
```

[Problema original en LeetCode](https://leetcode.com/problems/longest-increasing-subsequence/).

## Solución recomendada: guardar la mejor longitud que termina en cada posición

La respuesta pide una longitud, no los elementos elegidos. `largo[i]` es la longitud máxima de una subsecuencia creciente que **termina** en `numeros[i]`. Por sí solo, cada elemento ya forma una de longitud uno. Para extender una que termina en `j`, exige `j < i` y `numeros[j] < numeros[i]`. La igualdad no sirve.

```python
def longitud_creciente(numeros):
    largo = [1] * len(numeros)
    for i in range(len(numeros)):
        for j in range(i):
            if numeros[j] < numeros[i]:
                largo[i] = max(largo[i], largo[j] + 1)
    return max(largo, default=0)

print(longitud_creciente([3, 1, 2, 2, 4]))
```

[Recorrer las extensiones posibles](../walkthroughs/longest-increasing-subsequence.json)

¿Por qué funciona? Una subsecuencia que termina en `i` o bien contiene solo ese elemento, o bien tiene una posición anterior `j` justo antes de `i`. En ese segundo caso, los dos valores satisfacen la desigualdad estricta. Por inducción en el índice, `largo[j]` ya es el mejor largo que termina en `j`. Podemos anexar el elemento de `i` a una subsecuencia óptima de ese grupo, y ninguna extensión del mismo grupo puede ser más larga. Tomar el máximo sobre todos esos casos da `largo[i]`. La respuesta global es el máximo de la tabla: la mejor subsecuencia no tiene por qué terminar en el último elemento. Para una lista vacía, `default=0` devuelve cero.

Para `n` elementos, se examina una vez cada pareja de índices con `j < i`: tiempo **O(n²)** y espacio auxiliar **O(n)**. Esta versión es la recomendada para entender y adaptar el estado por posición; no pretende alcanzar el límite **O(n log n)** del reto adicional del enunciado.

Si el objetivo es maximizar la suma, empieza cada casilla con el valor del propio elemento y, al extender, suma ese valor en vez de uno. No bases el caso no vacío en cero: con valores negativos, cero podría representar una subsecuencia vacía no permitida. Si quieres contar cuántas subsecuencias alcanzan la longitud máxima, guarda también un conteo por posición: al mejorar una longitud, reemplaza su conteo; al empatar, suma el conteo de la otra posición anterior. Los grupos no se solapan porque tienen distinta penúltima posición. Al final, suma los conteos de las posiciones que alcanzan la longitud global.
