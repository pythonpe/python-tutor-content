# Valores, variables y asignación

Tienes dos cuadernos y quieres llevar la cuenta. Para poder usar ese número más adelante, le das un nombre en el programa: `cuadernos = 2`.

`cuadernos` es el nombre de la variable y `2` es su valor. El signo `=` indica una **asignación**: Python toma el valor de la derecha y se lo asigna al nombre de la izquierda. Si ejecutas solo esa línea, no aparece nada en pantalla. Para ver el valor, escribe `print(cuadernos)`: `print()` muestra el valor que le pasas entre paréntesis.

Si consigues otro cuaderno, puedes actualizar la cuenta sin escribir el total a mano:

```python
cuadernos = 2
cuadernos = cuadernos + 1
print(cuadernos)
```

[Recorrido paso a paso](../walkthroughs/primeros-programas-valores-variables.json)

En matemáticas, un número no puede ser igual a sí mismo más uno. En Python, `cuadernos = cuadernos + 1` es una instrucción, no una comparación. Python empieza por la derecha del `=`: usa el valor que tiene `cuadernos` en ese momento (`2`) y le suma `1`. Después asigna el resultado (`3`) a `cuadernos`. Cuando llega a `print(cuadernos)`, el valor ya cambió y el programa muestra `3`.

Prueba a cambiar solo la primera línea por `cuadernos = 5`. Antes de ejecutar el programa, predice qué número mostrará. ¿Qué valor usará Python para hacer la suma?

La misma regla sirve si a la derecha hay otro nombre. Si escribes `cuenta_anterior = cuadernos` cuando `cuadernos` vale `2`, Python asigna ese `2` a `cuenta_anterior`. Si después asignas un valor nuevo a `cuadernos`, el valor de `cuenta_anterior` no cambia.
