# Coin Change

Con monedas de valores 1, 3 y 4 puedes pagar 6 con `4 + 1 + 1` o con `3 + 3`. Elegir primero la moneda más grande que cabe no siempre da el menor número de monedas.

```python
pagos = [(4, 1, 1), (3, 3)]
print(min(len(pago) for pago in pagos))  # 2
```

[Problema original en LeetCode](https://leetcode.com/problems/coin-change/).

## Solución recomendada: guardar el mínimo por importe

Puedes usar cada denominación positiva tantas veces como necesites. Debes pagar el importe exacto; si es imposible, devuelve `-1`. Para pagar cero hacen falta cero monedas.

`mejor[total]` guarda el mínimo para pagar `total`. Para probar que la última moneda valga `moneda`, consulta el importe anterior `total - moneda` y añade una moneda a su mínimo. No consultes un índice negativo: en Python leerías desde el final de la lista. Usamos `importe + 1` como marca de imposible: con monedas de valor al menos uno, cualquier pago válido de hasta `importe` tiene como máximo `importe` monedas.

```python
def minimo_monedas(monedas, importe):
    imposible = importe + 1
    mejor = [0] + [imposible] * importe
    for total in range(1, importe + 1):
        for moneda in monedas:
            if moneda <= total:
                mejor[total] = min(mejor[total], mejor[total - moneda] + 1)
    return -1 if mejor[importe] == imposible else mejor[importe]

print(minimo_monedas([1, 3, 4], 6))
```

[Recorrer el mínimo para pagar seis](../walkthroughs/coin-change.json)

¿Por qué funciona? Para cero la tabla ya es correcta. Al calcular `total`, quitar la última moneda de cualquier pago válido deja un importe menor. Por inducción, su mínimo ya está en la tabla: si ese resto se puede pagar, añadir la moneda construye un pago válido. Si no se puede, la marca más uno no mejora la casilla. Como probamos todos los valores posibles para la última moneda, obtenemos el óptimo o conservamos la marca si no hay pago.

Para un importe `A` y `m` denominaciones, se inicializan `A + 1` casillas y se hacen `A × m` intentos. Tiempo **O(1 + A + Am)**, que para una lista no vacía se suele escribir **O(1 + Am)**; espacio auxiliar **O(A + 1)**. Esto cuenta comparaciones y operaciones enteras como de coste fijo, bajo los límites del problema. El tiempo depende del valor numérico del importe, no solo de cuántos dígitos tiene.

En las prácticas cambia la regla del pago. Con una tarifa por moneda, suma la tarifa al coste anterior en vez de sumar uno; `float("inf")` es mayor que cualquier coste entero y sigue siendo infinito al sumarle una tarifa. Con monedas físicas, procesa cada pieza por separado y recorre los importes de mayor a menor: para la pieza de valor 2, al actualizar el importe 4, la casilla 2 todavía no incluye esa pieza. Así no la gastas dos veces.
