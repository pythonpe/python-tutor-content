# Maximum Product Subarray

Busca el mayor producto de un tramo **contiguo y no vacío**: no puedes saltarte elementos. En `[2, -3, -4]`, el tramo `[2, -3]` da `-6`; multiplicarlo por `-4` lo convierte en el mejor tramo, con producto 24. Para tres elementos puedes comparar los seis tramos a mano:

```python
primero, segundo, tercero = 2, -3, -4
print(max(primero, segundo, tercero, primero * segundo,
          segundo * tercero, primero * segundo * tercero))  # 24
```

[Problema original en LeetCode](https://leetcode.com/problems/maximum-product-subarray/).

## Solución recomendada: conservar los dos extremos

Al llegar a `x`, un tramo que termina ahí o bien empieza en `x`, o bien prolonga algún tramo que terminaba justo antes. Si `x` es positivo, conserva el orden de los productos anteriores; si es negativo, lo invierte. Con cero, todas las prolongaciones dan cero. Por eso, para hallar los dos nuevos extremos basta comparar `x`, `x * mayor` y `x * menor`. Cada candidato es el producto de un tramo válido.

Con el primer elemento solo existe un tramo, así que ambos extremos empiezan en ese valor. El argumento anterior prueba que, si los extremos eran correctos en una posición, siguen siéndolo en la siguiente. El máximo global `mejor` reúne el mayor producto visto entre todos los finales; no exige que el tramo termine en el último elemento.

```python
def producto_maximo(numeros):
    mayor = menor = mejor = numeros[0]
    for i in range(1, len(numeros)):
        x = numeros[i]
        candidatos = (x, x * mayor, x * menor)
        mayor, menor = max(candidatos), min(candidatos)
        mejor = max(mejor, mayor)
    return mejor

print(producto_maximo([2, -3, -4]))
```

[Seguir cómo el menor producto se convierte en el mayor](../walkthroughs/maximum-product-subarray.json)

En la segunda vuelta, el candidato `-4 * -6` da 24. Si calcularas un extremo usando el otro ya actualizado, mezclarías dos posiciones. La tupla `candidatos` conserva los productos de la posición anterior hasta que hayas calculado ambos extremos. La solución usa **O(n)** operaciones y **O(1)** espacio auxiliar en cantidad de enteros; si los valores pueden crecer sin límite, el coste de operar con enteros en Python también depende de su número de bits.

Con los mismos estados puedes calcular el mínimo global si comparas los menores locales. También puedes guardar los mayores locales en una lista: su elemento `i` responde cuál es el producto máximo de los tramos que terminan exactamente en `i`, sin arrastrar máximos de posiciones anteriores.
