# Insert Interval

Un mapa de senderos marca tramos cerrados para mantenimiento. Si ya está cerrado del kilómetro 1 al 3 y añades un cierre del 3 al 5, no hay hueco: ambos incluyen el kilómetro 3. Usaremos pares `(inicio, fin)` para representar estos **intervalos cerrados**. Los tramos que ya están en el mapa llegan ordenados por inicio y no comparten ningún punto.

```python
primero = (1, 3)
nuevo = (3, 5)
print(nuevo[0] <= primero[1])  # True: comparten el punto 3
print((min(primero[0], nuevo[0]), max(primero[1], nuevo[1])))  # (1, 5)
```

La prueba del ejemplo basta porque `primero` empieza antes que `nuevo`. Si no sabes cuál empieza antes, comprueba ambos extremos: no hay solapamiento si uno termina estrictamente antes de que empiece el otro.

[Problema original en LeetCode](https://leetcode.com/problems/insert-interval/).

## Solución recomendada: conservar, fusionar y completar

Lleva un índice `i` y un tramo pendiente `(inicio, fin)`. Primero copia al resultado los tramos cuyo final sea menor que `inicio`: no alcanzan el nuevo cierre. Después, mientras el siguiente tramo empiece en `fin` o antes, actualiza el pendiente con el menor inicio y el mayor final. Por último, añade el tramo fusionado y copia los tramos restantes.

```python
def insertar(tramos, nuevo):
    resultado = []
    inicio, fin = nuevo
    i = 0
    while i < len(tramos) and tramos[i][1] < inicio:
        resultado.append(tramos[i])
        i += 1
    while i < len(tramos) and tramos[i][0] <= fin:
        a, b = tramos[i]
        inicio, fin = min(inicio, a), max(fin, b)
        i += 1
    resultado.append((inicio, fin))
    while i < len(tramos):
        resultado.append(tramos[i])
        i += 1
    return resultado

print(insertar([(0, 1), (3, 5), (7, 9), (12, 14)], (4, 7)))
```

[Recorrer la inserción de un cierre](../walkthroughs/insert-interval.json)

El primer bucle deja `(0, 1)` a la izquierda. El pendiente `(4, 7)` pasa a `(3, 7)` al encontrar `(3, 5)`; luego pasa a `(3, 9)` porque `(7, 9)` comparte el extremo 7. `(12, 14)` empieza después del 9, por lo que se conserva aparte.

El primer tramo que encuentra el segundo bucle no acaba antes de `inicio`, porque entonces lo habría copiado el primero. Si además empieza antes de `fin` o justo allí, se puede fusionar sin crear un hueco. Los tramos que siguen están más a la derecha porque los originales son disjuntos y están ordenados. Si alguno empieza después de `fin`, ninguno de los siguientes puede alcanzarlo desde la izquierda: ya puedes fijar el tramo pendiente. La lista vacía también funciona: solo se añade `nuevo`.

Para `n` tramos originales, el tiempo es **O(n)** en el peor caso: cada tramo se consume una vez y las inserciones al final de la lista cuestan **O(1)** amortizado. Se usan **O(1)** variables auxiliares sin contar el resultado, que ocupa **O(n + 1)** espacio en el peor caso. El análisis supone comparaciones de coordenadas de coste constante.

Para saber qué cierres originales se absorbieron, guarda sus índices en el segundo bucle, antes de avanzar `i`. Para calcular cuánto creció un cierre, compara su longitud `fin - inicio` con la del nuevo tramo antes de fusionar; en kilómetros, compartir solo el extremo no aporta longitud de intersección.
