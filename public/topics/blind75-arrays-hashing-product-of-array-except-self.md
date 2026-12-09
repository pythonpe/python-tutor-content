# Product of Array Except Self

Para cada casilla, multiplica lo que hay en todas las otras. Con `[2, 0, 3]`, solo la casilla central excluye el cero: su resultado es `6`, y los extremos dan `0`. [Problema original en LeetCode](https://leetcode.com/problems/product-of-array-except-self/).

```python
datos = [2, 0, 3]
print(datos[0] * datos[2])
print(datos[1] * datos[2])
```

Junta dos productos: los elementos estrictamente a la izquierda y los estrictamente a la derecha. Cuando no hay elementos a un lado, su producto es `1`, el valor neutro. Primero escribe los productos de la izquierda en `salida`. Luego recorre los índices al revés con `range(n - 1, -1, -1)` y multiplica por el producto de la derecha. En ambas pasadas usa el acumulador **antes** de incluir el valor actual.

```python
def productos_ajenos(datos):
    n = len(datos)
    salida = [1] * n
    izquierda = 1
    for i in range(n):
        salida[i] = izquierda
        izquierda *= datos[i]
    derecha = 1
    for i in range(n - 1, -1, -1):
        salida[i] *= derecha
        derecha *= datos[i]
    return salida

print(productos_ajenos([2, 0, 3]))
```

[Recorrer la solución](../walkthroughs/blind75-arrays-hashing-product-of-array-except-self.json)

Al visitar `i`, cada acumulador contiene solo el lado ya recorrido. Después de la primera pasada `salida[i]` contiene la izquierda; en la segunda se multiplica por la derecha antes de tocar `datos[i]`. Las dos partes no se solapan y omiten exactamente esa posición. No hay divisiones ni casos especiales para ceros. Para `n` posiciones, son O(n) operaciones en el peor caso y O(1) espacio auxiliar fuera de la salida O(n), en el modelo de productos de tamaño acotado. En Python los enteros pueden crecer: si los productos tienen muchos bits, tiempo y memoria en bits también dependen del tamaño de los operandos.

La primera pasada también sirve sola: devuelve el producto de los elementos **anteriores** a cada posición. Para procesar una tabla, reinicia ambos acumuladores por fila: una celda nunca debe heredar el producto de otra fila. Por ejemplo, `[[2, 3], [], [5]]` se transforma en `[[3, 2], [], [1]]`.
