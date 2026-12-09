# House Robber

En una fila de casas, cada casa tiene una cantidad no negativa. No puedes elegir dos casas vecinas. En `[4, 7, 4]`, elegir el 7 parece lo mejor si miras una sola casa, pero las dos de los extremos son compatibles y suman 8. Para estas tres casas basta comparar ambas opciones:

```python
izquierda, centro, derecha = 4, 7, 4
print(max(centro, izquierda + derecha))  # 8
```

[Problema original en LeetCode](https://leetcode.com/problems/house-robber/).

## Solución recomendada: tomar u omitir la última casa

El estado es el mejor total de un **prefijo**, es decir, de las primeras casas de la fila. Para incorporar una casa, compara dos planes:

- Si la omites, puedes conservar el mejor total del prefijo anterior: `uno_atras`.
- Si la tomas, su vecina anterior queda fuera. Puedes sumar su dinero al mejor total de hace dos prefijos: `dos_atras + dinero`.

Cada plan válido cae en uno de esos casos y, en cada caso, el total candidato es alcanzable. Para los prefijos sin casas el total es cero. Por lo tanto, si los dos totales anteriores son correctos, su comparación da el siguiente total correcto. La asignación múltiple evalúa el lado derecho con los valores anteriores antes de moverlos.

```python
def robar_fila(casas):
    dos_atras, uno_atras = 0, 0
    for dinero in casas:
        dos_atras, uno_atras = uno_atras, max(uno_atras, dos_atras + dinero)
    return uno_atras

print(robar_fila([4, 7, 4]))
```

[Recorrer las decisiones en tres casas](../walkthroughs/house-robber.json)

El 7 gana al procesar la segunda casa, pero eso no fija una elección para siempre. Al procesar la tercera, puedes recuperar el 4 del primer prefijo y sumarle el 4 actual. Para `n` casas, haces una pasada de **O(n)** tiempo y conservas **O(1)** espacio auxiliar.

Para adaptar la regla a casas cerradas, solo deja disponible la opción de omitirlas. Si cambia la distancia mínima entre dos elecciones, conviene guardar una tabla: `mejor[k]` es el total para las primeras `k` casas y `mejor[0]` vale cero. Si tomas la casa de índice `i` y deben quedar `d` casas sin elegir entre dos elegidas, solo puedes combinarla con las primeras `max(0, i - d)` casas. Por ejemplo, con `i = 3` y `d = 2`, solo queda disponible la casa de índice 0.
