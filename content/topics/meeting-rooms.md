# Meeting Rooms

[Problema original](https://leetcode.com/problems/meeting-rooms/)

Una persona quiere asistir a todas sus reuniones. Con reuniones de duración positiva y semiabiertas `[inicio, fin)`, comenzar justo al terminar la anterior no es un choque. Para dos reuniones ordenadas por inicio, solo hay choque si el segundo inicio es estrictamente menor que el primer final.

```python
fin_anterior = 4
for inicio in (4, 3):
    print(inicio < fin_anterior)
```

Se imprime `False` y luego `True`.

## Solución recomendada

`orden[i][0]` es el inicio actual y `orden[i - 1][1]` es el final anterior. La primera comparación, para el inicio 3, no encuentra choque; la segunda compara 5 con 6 y termina la búsqueda.

Si ningún par vecino choca, el final de cada reunión es menor o igual al siguiente inicio, que a su vez es menor o igual a cualquier inicio posterior. Por tanto, tampoco choca con una reunión no vecina. No hace falta comparar todos los pares. Si hay cero o una reunión, el bucle no da ninguna vuelta y la respuesta es `True`.

Para señalar qué reuniones chocan, conserva sus índices con `sorted(range(len(reuniones)), key=lambda i: reuniones[i][0])`. Si la agenda exige tiempo de traslado, compara el inicio vecino con el final anterior más ese tiempo, sin cambiar el orden de revisión.

```python
def puede_asistir(reuniones):
    orden = sorted(reuniones)
    for i in range(1, len(orden)):
        if orden[i][0] < orden[i - 1][1]:
            return False
    return True

reuniones = [(5, 7), (1, 3), (3, 6)]
print(puede_asistir(reuniones))
```

[Recorrido paso a paso](../walkthroughs/meeting-rooms.json)

**Complejidad.** Para `n` reuniones, tiempo `O(n log n)` y espacio auxiliar `O(n)` en el peor caso por la copia ordenada; el barrido puede detenerse temprano, pero la copia ya se ordenó. No es un coste esperado.
