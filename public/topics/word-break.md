# Word Break

Puedes dividir `panpan` en `pan` y `pan`: una palabra del diccionario se puede reutilizar. En cambio, que el comienzo de una cadena esté en el diccionario no basta; no debe quedar ningún carácter sin cubrir.

```python
texto = "panpan"
diccionario = {"pan"}
print(texto[:3] in diccionario and texto[3:] in diccionario)  # True
```

[Problema original en LeetCode](https://leetcode.com/problems/word-break/).

## Solución recomendada: marcar los prefijos que se pueden dividir

`posible[fin]` dice si puedes cubrir los primeros `fin` caracteres con palabras completas. El prefijo vacío sí se puede cubrir: no necesita palabras. Para marcar un nuevo prefijo, busca un corte `inicio`: lo anterior al corte debe ser posible y `texto[inicio:fin]` debe ser una palabra. El corte incluye `inicio` y excluye `fin`.

Si la palabra más larga tiene longitud `limite`, no hace falta mirar cortes anteriores a `fin - limite`. `and` evalúa la consulta al conjunto solo si el prefijo anterior ya es posible. `break` detiene la búsqueda para ese `fin`: con un corte válido basta.

```python
def se_puede_dividir(texto, palabras):
    diccionario = set(palabras)
    limite = max(map(len, diccionario), default=0)
    posible = [True] + [False] * len(texto)
    for fin in range(1, len(texto) + 1):
        for inicio in range(max(0, fin - limite), fin):
            if posible[inicio] and texto[inicio:fin] in diccionario:
                posible[fin] = True
                break
    return posible[len(texto)]

print(se_puede_dividir("abc", ["a", "ab", "c"]))
```

[Recorrer los cortes de `abc`](../walkthroughs/word-break.json)

¿Por qué funciona? La casilla cero es correcta. Supón que todas las casillas anteriores a `fin` lo son. Si encontramos un corte válido, concatenar una división del prefijo hasta `inicio` y la palabra final cubre todo el prefijo hasta `fin`. En el otro sentido, cualquier división válida tiene una última palabra no vacía del diccionario: su longitud no supera `limite` y el prefijo que deja atrás ya está marcado. Por eso la búsqueda lo encuentra si hace falta.

Sean `n` la longitud del texto, `L` la longitud máxima de palabra, `K = min(n, L)` y `D` el total de caracteres de las palabras de entrada (no vacías). Construir el conjunto cuesta **O(1 + D)** en tiempo esperado, incluyendo el hash de las palabras, y la búsqueda prueba hasta `K` cortes por prefijo. En Python, un segmento de longitud `k` cuesta hasta **O(k)** al copiarlo y hasta **O(k)** al calcular su hash por primera vez; incluso una comparación de igualdad puede costar **O(k)**. Con las consultas esperadas de una tabla hash, sumamos los costes de longitudes 1 a `K`: tiempo esperado **O(1 + D + n(1 + K²))**, no solo **O(nK)**. Con colisiones patológicas, las consultas pueden costar más. El espacio auxiliar es **O(1 + n + M + K)**, donde `M` es el número de palabras distintas: la tabla, las referencias del conjunto y un corte temporal; no se copian las palabras para construir el conjunto.

Para contar divisiones en vez de comprobar si existe una, suma los conteos de todos los cortes válidos, sin `break`. Para minimizar el número de palabras, compara los costes de esos mismos cortes más uno. En ambos casos, cada corte identifica dónde empieza la última palabra; distintos cortes corresponden a grupos disjuntos de divisiones.
