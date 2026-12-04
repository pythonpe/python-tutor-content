# Desempaquetado y diseño de firmas

Leo obtuvo 3 y 4 puntos en dos turnos. Queremos mostrar `Leo: 7/10`: los puntos se suman, pero el 10 es la escala, no otro puntaje.

La firma `def resumen(nombre, *puntos, escala):` indica cómo recibe los datos la función. `nombre` recibe el primer argumento posicional; `*puntos` recoge los posicionales restantes en una tupla. `escala`, al estar después de `*puntos`, es un parámetro **solo por nombre**.

Si los puntos ya están en una lista, escribe `*valores` en la llamada para pasarlos uno por uno, en orden. Si la escala está en el diccionario `opciones`, escribe `**opciones` para pasar cada par clave–valor como argumento por nombre. Aquí la clave `"escala"` da el nombre y `10` da el valor.

```python
def resumen(nombre, *puntos, escala):
    total = sum(puntos)
    return f"{nombre}: {total}/{escala}"

valores = [3, 4]
opciones = {"escala": 10}
print(resumen("Leo", *valores, **opciones))
```

[Recorrido paso a paso](../walkthroughs/comportamiento-python-desempaquetado-firmas.json)

La llamada equivale a `resumen("Leo", 3, 4, escala=10)`: en la llamada hay dos argumentos posicionales separados para los puntos; dentro de `resumen()`, `puntos` vale `(3, 4)`. `resumen()` devuelve `"Leo: 7/10"` y `print()` lo muestra. Sin pasar por un diccionario, `resumen("Leo", *valores, escala=10)` devuelve el mismo texto.

¿Qué pasaría con `resumen("Leo", *valores, 10)`? Ese último `10` se pasa por posición: entraría entre los valores destinados a `puntos`, no a `escala`. Python lanza `TypeError` porque falta el argumento `escala` y no ejecuta el cuerpo. También lanza `TypeError` si se le pasa `**{"maximo": 10}`: esta firma no acepta un argumento por nombre llamado `maximo`.

## Solo por nombre sin recoger posicionales

Si no necesitas recoger puntos u otros datos posicionales, pon un `*` aislado antes de las opciones que quieres nombrar:

```python
def configurar(*, limite):
    return limite

print(configurar(limite=3))
```

`configurar(limite=3)` devuelve `3`. En esta firma, el `*` aislado no recoge posicionales: separa los parámetros que solo se pueden pasar por nombre. `configurar(3)` y `configurar(*[3])` dan `TypeError`; ambos intentan pasar el `3` por posición. En cambio, `configurar(**{"limite": 3})` funciona porque pasa `limite=3` por nombre.

Al diseñar una firma, pide el nombre de una opción cuando ese nombre evita confundirla con los datos. Aquí, `escala=10` dice qué significa el `10` sin tener que consultar el cuerpo de `resumen()`.