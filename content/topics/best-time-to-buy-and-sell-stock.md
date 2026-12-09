# Best Time to Buy and Sell Stock

[Problema original en LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)

Si hoy el precio es 7 y antes fue 3 y luego 2, la mejor compra para vender hoy fue a 2. No hace falta guardar ambos precios: solo importa el menor. En cambio, el precio de mañana todavía no cuenta. Este primer tema prepara la idea de mantener un estado compacto al avanzar, aunque aquí no hay una ventana que se contraiga.

```python
precios = [3, 2, 7]
print(precios[2] - min(precios[0], precios[1]))  # 5
```

## Una pasada: compara antes de actualizar

Antes de examinar un día de venta, `minimo` guarda el precio más bajo de los días anteriores. Resta ese mínimo al precio del día y conserva la mejor ganancia encontrada. Después, incorpora el precio actual al mínimo: ya será un posible precio de compra para días futuros.

```python
def mejor_ganancia(precios):
    if not precios:
        return 0
    minimo = precios[0]
    mejor = 0
    for dia in range(1, len(precios)):
        precio = precios[dia]
        mejor = max(mejor, precio - minimo)
        minimo = min(minimo, precio)
    return mejor

print(mejor_ganancia([8, 3, 6, 2, 7]))  # 5
```

[Recorrido: observa el estado y el mejor resultado](../walkthroughs/best-time-to-buy-and-sell-stock.json)

Subrayado: compra candidata y venta de hoy.

| Día (índice) | Precio | Mínimo anterior | Ganancia si vendes hoy | Mejor hasta hoy | Mínimo para mañana |
| --- | --- | --- | --- | --- | --- |
| 0 | 8 | — | — | 0 | 8 |
| 1 | 3 | 8 | −5 | 0 | 3 |
| 2 | 6 | 3 | 3 | 3 | 3 |
| 3 | 2 | 3 | −1 | 3 | 2 |
| 4 | 7 | 2 | 5 | 5 | 2 |

El día 3 cambia el mejor precio de compra, no la mejor ganancia: el precio 2 sirve para ventas futuras. Para cada venta posible, usar el mínimo de los días anteriores da una ganancia al menos tan grande como usar cualquier otro precio de compra. Como el recorrido prueba todos los días de venta y `mejor` empieza en `0`, también considera la opción de no operar.

Con `n` precios y aritmética de coste constante, el tiempo es `O(n)` en el peor caso. El espacio adicional es `O(1)`: `range()` no construye una lista de índices y no copiamos los precios con un corte.

## Alternativa: comprueba todos los pares

```python
def mejor_ganancia_por_pares(precios):
    mejor = 0
    for compra in range(len(precios)):
        for venta in range(compra + 1, len(precios)):
            mejor = max(mejor, precios[venta] - precios[compra])
    return mejor

print(mejor_ganancia_por_pares([8, 3, 6, 2, 7]))  # 5
```

Los dos bucles muestran de forma directa qué significa que la compra sea anterior a la venta. Para entradas pequeñas, este código sirve además de referencia para comprobar la versión de una pasada. La desventaja es que repite comparaciones: recorre todos los pares y usa `O(n²)` tiempo en el peor caso, aunque conserva `O(1)` espacio adicional.

Para la práctica de la caída, invierte el papel del mínimo: guarda el precio anterior más alto. Si necesitas devolver días, guarda también el índice asociado al extremo y los índices al mejorar el resultado.
