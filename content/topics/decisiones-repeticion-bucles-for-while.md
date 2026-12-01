# Bucles con `for`, `range()` y `while`

Un bucle ejecuta el mismo bloque de instrucciones varias veces. Cada ejecución del bloque es una **vuelta**. Con `for`, las vueltas siguen los valores que hay para recorrer. Con `while`, cada vuelta depende de que una condición siga siendo verdadera.

## `for`: tomar el siguiente valor

```python
for paso in range(1, 4):
    print(paso)
```

[Recorrido de `for`](../walkthroughs/decisiones-repeticion-bucles-for-while.json)

`range(1, 4)` da los valores `1`, `2` y `3`. El inicio se incluye y el límite de la derecha queda fuera. En cada vuelta, `paso` recibe el siguiente valor y Python vuelve a ejecutar el mismo `print(paso)`. Después de mostrar `3`, ya no queda otro valor y se termina el bucle. No hay una vuelta con `4`.

Por defecto, `range()` avanza de uno en uno. El tercer argumento cambia ese salto: `range(2, 11, 2)` empieza en `2` y avanza de dos en dos sin llegar a `11`. Da `2`, `4`, `6`, `8` y `10`.

## `while`: volver a comprobar la condición

```python
intentos = 3
while intentos > 0:
    print(intentos)
    intentos = intentos - 1
print("Listo")
```

[Recorrido de `while`](../walkthroughs/decisiones-repeticion-bucles-for-while-cuenta-atras.json)

Antes de entrar al bloque, Python comprueba `intentos > 0`. Con `3`, da `True`: el bloque muestra `3` y resta `1`. Luego Python vuelve a la misma condición, ahora con `2`.

En la tercera vuelta se muestra `1` y se asigna `0` a `intentos`. La comprobación siguiente da `False`, así que Python sale sin mostrar `0`. `print("Listo")` no tiene sangría: queda fuera del bucle y se ejecuta una sola vez.

Prueba cambiando solo `intentos = 3` por `intentos = 0`. La primera comprobación ya da `False`: el bloque no se ejecuta ni una vez y solo aparece `Listo`. Si quitas la resta del ejemplo original, `intentos` se queda en `3` y la condición nunca deja de cumplirse.
