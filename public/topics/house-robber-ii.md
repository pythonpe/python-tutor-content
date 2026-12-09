# House Robber II

La primera y la última casa ahora también son vecinas. En `[5, 1, 3, 6]`, no puedes sumar 5 y 6. Para cuatro casas de valor no negativo basta comparar los dos pares opuestos: cualquier elección de una sola casa se puede extender a uno de esos pares sin perder dinero.

```python
primera, segunda, tercera, ultima = 5, 1, 3, 6
print(max(primera + tercera, segunda + ultima))  # 8
```

[Problema original en LeetCode](https://leetcode.com/problems/house-robber-ii/).

## Solución recomendada: abrir el círculo de dos maneras

Si hay una sola casa, puedes tomarla: no es vecina de sí misma. Si hay dos o más, toda selección válida omite al menos un extremo. Calcula el mejor total sin la última casa y el mejor sin la primera. No hace falta obligar a tomar el otro extremo: una selección que omite ambos es válida en los dos cálculos.

Cada intervalo resultante es una fila. `desde` está incluido y `hasta` queda fuera, como en `range(desde, hasta)`. La auxiliar compara omitir la casa actual (`uno_atras`) y tomarla (`dos_atras + casas[i]`). Si omites, el mejor total anterior sigue disponible; si tomas, eliminas a la vecina y sumas al mejor total de hace dos prefijos. Ambas opciones son alcanzables desde el caso vacío, cuyo total es cero. Así se obtiene el óptimo de cada fila. Como todas las selecciones válidas del círculo aparecen en al menos una fila y ninguna de las filas permite tomar ambos extremos, el máximo de los dos totales resuelve el círculo.

```python
def robar_tramo(casas, desde, hasta):
    dos_atras, uno_atras = 0, 0
    for i in range(desde, hasta):
        dos_atras, uno_atras = uno_atras, max(uno_atras, dos_atras + casas[i])
    return uno_atras

def robar_circulo(casas):
    n = len(casas)
    if n == 1:
        return casas[0]
    sin_ultima = robar_tramo(casas, 0, n - 1)
    sin_primera = robar_tramo(casas, 1, n)
    return max(sin_ultima, sin_primera)

print(robar_circulo([5, 1, 3, 6]))
```

[Comparar las dos filas del mismo círculo](../walkthroughs/house-robber-ii.json)

Cada pasada visita `n - 1` casas y guarda dos totales. El tiempo es **O(n)** y el espacio auxiliar es **O(1)**: pasar índices evita copiar listas con cortes.

Si ya sabes qué casa queda fuera (por ejemplo, por estar cerrada), basta recorrer la fila que empieza justo después de ella y termina justo antes. Si debes tomar una casa, suma su dinero y excluye a sus dos vecinas: lo que quede forma una sola fila, posiblemente vacía. Para avanzar en el orden circular, usa `(inicio + paso) % n`; al pasar del último índice, el residuo vuelve a 0.
