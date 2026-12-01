# Operadores, expresiones y precedencia

Compras tres unidades a cuatro soles cada una y pagas dos soles por el envío. Para calcular el total, primero multiplicas el precio por la cantidad y luego sumas el envío.

```python
precio = 4
cantidad = 3
total = precio * cantidad + 2
print(total)
```

[Recorrido paso a paso](../walkthroughs/primeros-programas-operadores-expresiones.json)

En la tercera línea, `precio * cantidad + 2` es una **expresión**: Python la evalúa para obtener un valor. `*` y `+` son los **operadores** que indican qué cálculos hacer. Como `*` tiene mayor **precedencia** que `+`, Python calcula `4 * 3` primero. Luego calcula `12 + 2`, asigna `14` a `total` y, en la última línea, `print(total)` lo muestra.

Entre los operadores de este tema, `*`, `/`, `//` y `%` tienen la misma prioridad, por encima de `+` y `-`. Cuando dos de estos operadores tienen la misma prioridad y no hay paréntesis que los agrupen de otro modo, se aplican de izquierda a derecha: `10 - 3 + 2` se calcula como `(10 - 3) + 2` y da `9`.

## Qué cambian los paréntesis

Si escribes `precio * (cantidad + 2)`, Python calcula primero `3 + 2` y luego multiplica `4 * 5`. El resultado es `20`. Los números son los mismos, pero ahora el `2` aumenta la cantidad en vez de sumarse al costo como envío.

## Tres formas de mirar un reparto

Si tienes 14 cuadernos y quieres armar paquetes de 4, puedes hacer tres preguntas distintas:

- `14 / 4` da `3.5`: ¿cuánto da la división?
- `14 // 4` da `3`: ¿cuántos paquetes completos puedes armar?
- `14 % 4` da `2`: ¿cuántos cuadernos sobran?

Con enteros positivos, `//` da el número de grupos completos y `%` da el resto. En cambio, `/` devuelve un `float` aunque la división sea exacta: `12 / 4` da `3.0`.
