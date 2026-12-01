# Comparaciones y operadores lógicos

Para reservar un lugar, debe quedar al menos un cupo y la persona no debe estar inscrita. Podemos comprobar esa regla y guardar el resultado antes de usarlo para tomar una decisión.

```python
cupos = 2
inscrito = False
puede_reservar = cupos > 0 and not inscrito
print(puede_reservar)
```

[Recorrido paso a paso](../walkthroughs/decisiones-repeticion-comparaciones-booleanos.json)

## Comparar devuelve un booleano

`cupos = 2` asigna el valor `2` a `cupos`. En cambio, `cupos > 0` comprueba si ese valor es mayor que cero. El resultado es el booleano `True`. Si `cupos` vale `0`, la misma comparación da `False`: cero no es mayor que cero.

Para comprobar si dos valores son iguales, usa `==`, no `=`. En `18 >= 18`, el operador `>=` significa «mayor o igual que»: el resultado es `True`. Con `18 > 18`, da `False`. En el otro sentido, `<=` significa «menor o igual que»: `5 <= 5` da `True`.

## Exigir las dos condiciones con `and`

`inscrito` vale `False`: la persona no está inscrita. `not inscrito` invierte ese booleano y da `True`. Ese es el valor que entra en `and`, no el `False` original de `inscrito`.

En el ejemplo, `cupos > 0` da `True` y `not inscrito` también da `True`. Como se cumplen ambas condiciones, `True and True` da `True`. Python asigna el resultado a `puede_reservar` y `print()` lo muestra. Cambia solo `inscrito` a `True` y predice la salida: ¿basta con que queden cupos?

## Aceptar que se cumpla al menos una con `or`

Para saber si un día es fin de semana, basta con que sea sábado o domingo: `dia == "sábado" or dia == "domingo"`. Si `dia` vale `"domingo"`, la primera comparación da `False` y la segunda da `True`, así que la expresión da `True`. Si vale `"lunes"`, las dos dan `False`.

Escribe la comparación completa a ambos lados de `or`. En `dia == "sábado" or "domingo"`, la segunda parte es solo una cadena de texto: Python no la compara con `dia`.
