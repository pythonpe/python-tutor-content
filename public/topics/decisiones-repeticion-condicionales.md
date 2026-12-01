# Condicionales con `if`, `elif` y `else`

En el tema anterior usaste comparaciones para obtener `True` o `False`. Ahora vas a usar esos resultados para elegir qué instrucciones se ejecutan. Queremos asignar un nivel según la nota: `"alto"` desde `16`, `"aprobado"` desde `11` si no llega a `16`, y `"practicar"` en los demás casos.

```python
nota = 16
if nota >= 16:
    nivel = "alto"
elif nota >= 11:
    nivel = "aprobado"
else:
    nivel = "practicar"
print(nivel)
```

[Recorrido paso a paso](../walkthroughs/decisiones-repeticion-condicionales.json)

## Python elige el primer bloque que corresponde

Con `nota = 16`, Python empieza por `if nota >= 16:`. La comparación da `True`, así que ejecuta el bloque de `if` y asigna `"alto"` a `nivel`. No evalúa la condición del `elif` ni ejecuta el bloque de `else`.

Si la primera comparación da `False`, Python pasa al `elif`. Con `nota = 11`, `nota >= 16` da `False` y `nota >= 11` da `True`, así que `nivel` recibe `"aprobado"`. Con `nota = 10`, las dos condiciones dan `False` y se ejecuta `else`. `else` no tiene una condición propia: cubre el caso en que ninguna de las anteriores se cumple.

El orden cambia el resultado cuando las condiciones se superponen. Si pusieras `nota >= 11` primero, una nota de `16` quedaría como `"aprobado"`: Python se quedaría con ese primer bloque sin comprobar si también alcanza el nivel alto.

## La sangría marca dónde termina cada bloque

`if`, `elif` y `else` están alineados y sus encabezados terminan en `:`. Las instrucciones con sangría debajo de cada encabezado forman su bloque. `print(nivel)` vuelve a quedar alineado con `if`: está fuera de la cadena y se ejecuta después de cualquiera de los tres bloques, cuando `nivel` ya tiene un valor.

No hay obligación de usar las tres partes. Si solo hay dos casos, puedes usar `if` y `else` sin `elif`.
