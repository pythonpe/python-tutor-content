# Merge Intervals

[Problema original](https://leetcode.com/problems/merge-intervals/)

Un mapa guarda zonas de cobertura como pares `(inicio, fin)`. Ambos extremos pertenecen al intervalo: `(2, 5)` y `(5, 7)` comparten el punto 5. En cambio, empezar en 6 dejaría un hueco tras 5.

```python
inicio, fin = 2, 5
for siguiente in (5, 6):
    print(siguiente <= fin)
```

Se imprime `True` y luego `False`.

## Solución recomendada

`sorted(tramos)` crea una lista nueva: ordena los pares por inicio y, para inicios iguales, por fin. `unidos[-1]` es el último tramo de salida. Si empieza un tramo después de ese final, lo agregas; si no, conservas el inicio anterior y tomas el mayor de los finales. Así un tramo contenido como `(2, 3)` no acorta `(1, 4)`.

¿Por qué basta mirar el último? Cuando aparece un hueco, todos los inicios que quedan están al otro lado. Ningún tramo posterior puede volver a unir lo que ya quedó separado. Cada vuelta conserva exactamente la unión de lo leído hasta entonces.

Para medir la cobertura continua, suma `fin - inicio` **después** de fusionar. Si en cambio necesitas saber cuántos tramos originales originaron cada tramo fusionado, lleva un contador: añade uno al abrir cada tramo y aumenta el último contador cuando hay fusión, incluso si el final no cambia.

```python
def fusionar(tramos):
    unidos = []
    for inicio, fin in sorted(tramos):
        if not unidos or inicio > unidos[-1][1]:
            unidos.append((inicio, fin))
        else:
            anterior, limite = unidos[-1]
            unidos[-1] = (anterior, max(limite, fin))
    return unidos

tramos = [(8, 9), (4, 6), (1, 4), (2, 3)]
print(fusionar(tramos))
```

[Recorrido paso a paso](../walkthroughs/merge-intervals.json)

**Complejidad.** Tiempo `O(n log n)` en el peor caso para `n` tramos: ordenar domina el barrido lineal. Espacio auxiliar `O(n)` por la copia ordenada y el ordenamiento, sin contar hasta `n` pares de salida. No es un coste esperado.
