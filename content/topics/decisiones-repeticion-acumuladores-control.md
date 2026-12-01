# Acumuladores, `break` y `continue`

Para sumar varios importes, necesitas un nombre que conserve el total de una vuelta a la siguiente. Ese total es un **acumulador**. Empieza con `total = 0` antes del bucle: si lo pusieras dentro, perderías lo sumado en las vueltas anteriores.

`total += importe` hace lo mismo que `total = total + importe` en este ejemplo. Python toma el valor anterior de `total`, le suma `importe` y asigna el resultado a `total`. Para **contar** en vez de sumar importes, la idea es la misma: empieza con `validas = 0` y ejecuta `validas += 1` por cada valor que cumpla tu condición.

## `continue`: saltar el resto de la vuelta

```python
total = 0
for importe in [4, 0, 3]:
    if importe == 0:
        continue
    total += importe
print(total)
```

[Recorrido de `continue`](../walkthroughs/decisiones-repeticion-acumuladores-control.json)

`[4, 0, 3]` es una lista con tres valores. El `for` los toma en ese orden, igual que tomaba los valores de `range()` en el tema anterior. Con `4`, la condición `importe == 0` da `False` y el total pasa de `0` a `4`. Cuando `importe` vale `0`, `continue` vuelve al `for` sin ejecutar `total += importe`. El total sigue en `4`. Luego el `for` toma `3`, lo suma y, al terminar el bucle, `print(total)` muestra `7`.

Sumar el `0` también daría `7`. Aquí el cero sirve para ver qué instrucción se salta, no para cambiar la suma.

## `break`: salir del bucle

```python
total = 0
for importe in [4, 0, 3]:
    if importe == 0:
        break
    total += importe
print(total)
```

[Recorrido de `break`](../walkthroughs/decisiones-repeticion-acumuladores-control-break.json)

Solo cambió una instrucción. Cuando `importe` vale `0`, `break` termina el bucle: no se ejecuta la suma de esa vuelta ni se llega al `3`. Python continúa en `print(total)`, que está fuera del bucle y muestra `4`.

Puedes aplicar la misma idea para encontrar el primer valor que cumple una condición. Empieza con `primero = None` para indicar que aún no encontraste ninguno. Cuando encuentres un número negativo, guarda ese número en `primero` **antes** de ejecutar `break`. Si no hay coincidencias, `primero` conserva `None`.
