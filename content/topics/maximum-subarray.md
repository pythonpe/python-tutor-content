# Maximum Subarray

Cada número registra la ganancia o pérdida de un día. Busca el saldo más alto que puedas obtener eligiendo un tramo de días consecutivos y no vacío. No puedes saltarte un día malo en medio del tramo. [Problema original en LeetCode](https://leetcode.com/problems/maximum-subarray/).

```python
saldo = [-4, 3, -1, 5, -8]
tramo = saldo[1:4]
print(tramo, sum(tramo))
```

El corte `saldo[1:4]` toma los índices 1, 2 y 3; el 4 queda fuera. El tramo suma 7 aunque contiene una pérdida. Esto calcula la suma de un tramo conocido: aún falta descubrir cuál conviene elegir.

## Solución: reiniciar o extender

Kadane mantiene dos resultados distintos: `actual`, la mayor suma de un tramo que **termina** en el índice que miras, y `mejor`, la mayor suma de cualquier tramo visto hasta ahí. Inicializa ambos con `datos[0]`: el tramo vacío no compite, ni siquiera si todas las cifras son negativas.

Al llegar a un nuevo valor `x`, un tramo que acaba ahí solo puede empezar en `x` o extender un tramo que acababa justo antes. Entre todas las extensiones, basta la que partía de la mayor suma: a todas se les añade el mismo `x`, así que ninguna inferior puede adelantarla. Si la suma anterior es negativa, empezar en `x` supera incluso a esa mejor extensión. Guarda el resultado en `actual` y compara con `mejor`, que incluye también los tramos que acabaron antes.

Con `n = len(datos)`, el tiempo es Θ(n) y el espacio auxiliar Θ(1) en el peor caso, contando cada suma y comparación de enteros como constante. No se copia la lista. No dependemos de un coste esperado.

```python
def mejor_suma(datos):
    actual = mejor = datos[0]
    for i in range(1, len(datos)):
        x = datos[i]
        actual = max(x, actual + x)
        mejor = max(mejor, actual)
    return mejor

print(mejor_suma([-4, 3, -1, 5, -8]))
```

[Recorrido paso a paso](../walkthroughs/maximum-subarray.json)

## Alternativa: enumerar tramos

Fija el inicio y amplía el tramo de uno en uno. Sirve de referencia para contrastar Kadane con entradas pequeñas porque prueba cada tramo directamente. Para `n` valores toma Θ(n²) tiempo y Θ(1) espacio auxiliar en el peor caso con el mismo modelo de coste; no es adecuada para listas grandes.

En los ejercicios, si necesitas que el tramo tenga al menos dos elementos, puedes extender la mejor suma de **cualquier** tramo no vacío que acababa justo antes. Si el tramo debe quedar entre separadores, cada separador borra el estado de extensión, no el récord ya encontrado.

```python
def mejor_suma_exhaustiva(datos):
    mejor = datos[0]
    for inicio in range(len(datos)):
        suma = 0
        for fin in range(inicio, len(datos)):
            suma += datos[fin]
            mejor = max(mejor, suma)
    return mejor

print(mejor_suma_exhaustiva([-4, 3, -1, 5, -8]))
```
