# Top K Frequent Elements

Una radio quiere saber qué `k` canciones sonaron más veces. El identificador de la canción no es su frecuencia: en `[9, 2, 2]` gana el `2`. Si hay empate, aquí admitimos cualquiera de los valores empatados en el corte. [Problema original en LeetCode](https://leetcode.com/problems/top-k-frequent-elements/).

```python
from collections import Counter
print(Counter([9, 2, 2])[2])
```

Cuenta primero las apariciones. Después crea cubetas: `cubetas[f]` contiene los valores con frecuencia `f`. Usa una lista nueva por cubeta; repetir una sola lista compartiría los cambios. Recorre las cubetas desde la frecuencia más alta y para al reunir `k` valores.

```python
from collections import Counter

def mas_frecuentes(datos, k):
    if k == 0:
        return []
    conteos = Counter(datos)
    n = len(datos)
    cubetas = [[] for _ in range(n + 1)]
    for valor, frecuencia in conteos.items():
        cubetas[frecuencia].append(valor)
    elegidos = []
    for frecuencia in range(n, 0, -1):
        for valor in cubetas[frecuencia]:
            elegidos.append(valor)
            if len(elegidos) == k:
                return elegidos

print(mas_frecuentes([9, 2, 2, 5, 5, 5], 2))
```

[Recorrer la solución](../walkthroughs/blind75-arrays-hashing-top-k-frequent-elements.json)

Cada valor distinto entra una sola vez en la cubeta que indica su frecuencia. Al añadirlo, no queda pendiente ningún valor de frecuencia mayor. Una cubeta vacía no aporta nada. Supón `0 ≤ k ≤ u`, con `u` valores distintos y `n` lecturas de tamaño acotado. El conteo cuesta O(n) esperado y O(nu) en el peor caso de colisiones; crear y barrer cubetas cuesta O(n) sin hashing, e insertar todos los valores cuesta O(u) amortizado. El espacio auxiliar es O(n + u), además de O(k) de salida. El camino `k == 0` cuesta O(1) tiempo y espacio.

**Alternativa: ordenar las claves.** Evita crear `n + 1` cubetas, lo que puede ahorrar espacio si `u` es pequeño. Tras el conteo, ordenar cuesta O(u log(u + 1)) tiempo en el peor caso y O(u) espacio auxiliar. `key=conteos.get` obtiene la frecuencia de cada clave y `reverse=True` pone las más frecuentes primero. El conteo conserva su coste de hashing.

```python
from collections import Counter

def mas_frecuentes_ordenados(datos, k):
    conteos = Counter(datos)
    return sorted(conteos, key=conteos.get, reverse=True)[:k]

print(mas_frecuentes_ordenados([9, 2, 2, 5, 5, 5], 2))
```

Para quedarte con **todos** los empatados en la frecuencia máxima, no pares en un número fijo de resultados. Obtén primero el máximo con `max(conteos.values(), default=0)` y elige todas las claves que lo igualen. Para un umbral, compara con `>=` y recorre `conteos.items()`: las claves de `Counter` mantienen el orden en que aparecieron por primera vez.
