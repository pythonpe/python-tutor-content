# Non-overlapping Intervals

[Problema original](https://leetcode.com/problems/non-overlapping-intervals/)

Si varias actividades quieren usar el mismo taller, puedes descartar algunas para que las demás quepan. Tratamos cada turno como `[inicio, fin)`: ocupa desde su inicio pero no en el instante en que acaba. Por eso un turno puede empezar exactamente cuando termina otro. Los turnos tienen duración positiva.

```python
fin_elegido = 4
for inicio in (3, 4):
    print(inicio >= fin_elegido)
```

Solo el segundo turno cabe: se imprime `False` y luego `True`.

## Solución recomendada

Conservar el máximo número de turnos equivale a descartar el mínimo. `key=lambda turno: turno[1]` usa el final como clave. En lugar de reservar primero el turno que empieza a las 0 y ocupa hasta las 7, eliges el que termina a las 3, luego el que termina a las 5 y por último el de 5 a 6. `fin_elegido` queda igual cuando descartas un turno; `None` indica que todavía no has reservado ninguno.

¿Por qué elegir el que termina primero? Toma cualquier agenda óptima para lo que queda. Puedes sustituir su primer turno por el compatible que termina antes: al acabar igual o antes, no pierdes ninguno de los turnos posteriores. Repite el mismo argumento después de fijar cada final. No vale elegir por duración ni por inicio: el dato que deja espacio es el final.

Para recuperar los índices originales, ordena los índices con `sorted(range(len(turnos)), key=lambda i: turnos[i][1])`. Los empates conservan el orden original. Si necesitas un descanso de `pausa` unidades, cambia el límite de compatibilidad a `fin_elegido + pausa`; como la pausa es igual para todos, terminar antes sigue dejando al menos el mismo espacio.

```python
def min_descartes(turnos):
    fin_elegido = None
    conservados = 0
    for inicio, fin in sorted(turnos, key=lambda turno: turno[1]):
        if fin_elegido is None or inicio >= fin_elegido:
            fin_elegido = fin
            conservados += 1
    return len(turnos) - conservados

turnos = [(0, 7), (1, 3), (3, 5), (5, 6)]
print(min_descartes(turnos))
```

[Recorrido paso a paso](../walkthroughs/non-overlapping-intervals.json)

**Complejidad.** Para `n` turnos, tiempo `O(n log n)` y espacio auxiliar `O(n)` en el peor caso, por la lista ordenada y las claves; el barrido usa espacio constante adicional. No es un coste esperado.
