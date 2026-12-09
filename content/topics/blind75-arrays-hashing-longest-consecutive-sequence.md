# Longest Consecutive Sequence

En un inventario desordenado, `[3, 20, 1, 2, 2]` contiene la racha `1, 2, 3`. Las posiciones no tienen por qué ser vecinas y repetir `2` no alarga la racha. Buscamos su longitud, `3`. [Problema original en LeetCode](https://leetcode.com/problems/longest-consecutive-sequence/).

```python
presentes = set([3, 20, 1, 2, 2])
print(1 in presentes and 2 in presentes and 3 in presentes)
print(0 in presentes, 4 in presentes)
```

Convierte los valores en un conjunto. Un valor `inicio` solo abre una racha si `inicio - 1` no está en el conjunto. Desde allí, prueba sucesores hasta que falte uno. Al recorrer el conjunto no dependes de ningún orden; el visor fija un orden posible para que puedas seguir los estados, pero el código no ordena el conjunto.

```python
def racha_mayor(datos):
    presentes = set(datos)
    mejor = 0
    for inicio in presentes:
        if inicio - 1 in presentes:
            continue
        fin = inicio
        while fin + 1 in presentes:
            fin += 1
        mejor = max(mejor, fin - inicio + 1)
    return mejor

print(racha_mayor([3, 20, 1, 2, 2]))
```

[Recorrer la solución](../walkthroughs/blind75-arrays-hashing-longest-consecutive-sequence.json)

Cada racha maximal tiene exactamente un inicio: su menor valor. Ahí el `while` examina todos sus sucesores y se detiene en el primer hueco. `fin` es el último número incluido, por eso la longitud es `fin - inicio + 1`. Los puntos interiores se saltan con `continue`; no se vuelven a expandir. El visor ilustra una visita posible: `1`, `2`, `3`, `20`. Cambiar ese orden no cambia el máximo. Con `n` enteros de tamaño acotado y `u` valores distintos, se hacen O(n + u) operaciones de conjunto: cada sucesor encontrado pertenece a una única racha. Tiempo O(n + u) esperado, O((n + u)u) con colisiones adversas, y espacio auxiliar O(u). Para entrada vacía devuelve `0`.

**Alternativa: ordenar sin hashing.** Recorre la lista ordenada, omite los duplicados y reinicia la longitud cuando haya un hueco. Para `n` valores cuesta O(n log n) tiempo en el peor caso y O(n) espacio auxiliar por la copia ordenada. A diferencia del conjunto, este método puede recorrer todos los valores repetidos antes de descartarlos.

```python
def racha_ordenada(datos):
    anterior = None
    mejor = largo = 0
    for valor in sorted(datos):
        if valor == anterior:
            continue
        if anterior is not None and valor == anterior + 1:
            largo += 1
        else:
            largo = 1
        anterior = valor
        mejor = max(mejor, largo)
    return mejor

print(racha_ordenada([3, 20, 1, 2, 2]))
```

Para devolver el intervalo, guarda ambos extremos de la mejor racha; si hay empate, compara los inicios en vez de confiar en el orden del conjunto. Para contar rachas que superen un mínimo, cambia la actualización del máximo por un incremento al final de cada racha que cumpla la condición.
