# Container With Most Water

Imagina postes verticales en posiciones consecutivas. Para dos postes, la distancia horizontal es el ancho; el agua desborda por el más bajo, que determina la altura útil. Buscamos el par de mayor área, no el poste más alto ni la pareja más separada por sí sola. Las alturas son enteros no negativos. [Problema original en LeetCode](https://leetcode.com/problems/container-with-most-water/).

```python
alturas = [2, 5, 1, 4, 1]
for izq, der in [(0, 4), (1, 3)]:
    ancho = der - izq
    limite = min(alturas[izq], alturas[der])
    print(ancho * limite)
```

El primer par tiene ancho `4`, pero solo retiene hasta altura `1`. El segundo tiene ancho `2` y retiene hasta altura `4`. El área sube de `4` a `8` aun con menos ancho.

## Medir antes de mover

```python
def area_maxima(alturas):
    izq, der = 0, len(alturas) - 1
    mejor = 0
    while izq < der:
        area = (der - izq) * min(alturas[izq], alturas[der])
        mejor = max(mejor, area)
        if alturas[izq] <= alturas[der]:
            izq += 1
        else:
            der -= 1
    return mejor

print(area_maxima([2, 5, 1, 4, 1]))
```

[Recorrer la solución](../walkthroughs/blind75-two-pointers-container-with-most-water.json)

Empieza por los postes exteriores. Calcula el área, actualiza `mejor` y mueve el extremo más bajo. Si es el izquierdo, cualquier otro par que conserve ese poste y use otro dentro del intervalo tendrá menos ancho y una altura útil que como máximo será la del mismo poste izquierdo. Su área no puede mejorar la que ya mediste. Por eso no pierdes ninguna mejora al descartar ese extremo. Si el más bajo es el derecho, el razonamiento se refleja. Cuando las alturas empatan, ambos extremos cumplen por separado la misma regla de descarte; este código elige avanzar el izquierdo.

En cada vuelta, el mejor par ya se midió o todavía puede encontrarse dentro del tramo pendiente. Cuando los índices se juntan, no queda ningún par pendiente. Si hay menos de dos postes, no se mide ningún par y esta función devuelve `0`.

Para `n` postes, **O(n)** tiempo de peor caso y **O(1)** espacio auxiliar, contando las operaciones con alturas y áreas como constantes para enteros de tamaño acotado. Cada vuelta mueve un índice una posición hacia el otro.

## Alternativa: medir todos los pares

```python
def area_por_fuerza_bruta(alturas):
    mejor = 0
    for izq in range(len(alturas)):
        for der in range(izq + 1, len(alturas)):
            area = (der - izq) * min(alturas[izq], alturas[der])
            mejor = max(mejor, area)
    return mejor

print(area_por_fuerza_bruta([2, 5, 1, 4, 1]))
```

Sirve para contrastar resultados en datos pequeños y no depende de una regla de descarte. Examina todos los pares incluso si el óptimo aparece primero: **O(n²)** tiempo y **O(1)** espacio auxiliar en el peor caso.

Si los postes ya no están a intervalos iguales, mide el ancho como `posiciones[der] - posiciones[izq]`. Si las coordenadas crecen estrictamente, mover un extremo hacia el centro sigue acortando el ancho. Y si solo te interesa alcanzar un umbral, una medición que sea igual o superior basta para contestar antes de agotar el tramo.
