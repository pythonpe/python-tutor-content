# Comprensiones legibles

## Listas: filtrar y transformar

De una lista de medidas, queremos duplicar solo las que sean mayores que `1`. Con un bucle, empezamos con una lista vacía. En cada vuelta, `for` toma una medida de `medidas`. Si pasa el filtro, calculamos su doble y `append()` lo añade a `dobles`:

```python
medidas = [1, 2, 3]
dobles = []
for medida in medidas:
    if medida > 1:
        dobles.append(medida * 2)
print(dobles)
```

Una comprensión de lista construye la misma lista en una expresión. Para seguirla, busca primero `for medida in medidas`: de ahí sale cada valor de `medida`. Después lee el filtro, `if medida > 1`. Solo si se cumple, Python calcula `medida * 2`, la expresión que está al principio, y añade el resultado a la nueva lista.

```python
medidas = [1, 2, 3]
dobles = [medida * 2 for medida in medidas if medida > 1]
print(dobles)
```

[Recorrido de listas](../walkthroughs/comportamiento-python-comprensiones-orden.json)

Python prueba `1` y lo descarta sin multiplicarlo. Luego prueba `2`, añade `4` y solo entonces pasa al `3`. Ambos programas muestran `[4, 6]` en el orden en que se añadieron los valores, sin cambiar `medidas`.

Prueba ambos programas con `medidas = [0, 1]`: se evalúa el filtro dos veces, pero no se añade nada. Con `medidas = []` tampoco se añade nada, aunque esta vez ni siquiera se evalúa el filtro. En los dos casos se muestra `[]`.

En el ejercicio de los nombres, la condición se aplica al texto **sin** los espacios de los bordes. Por ejemplo, `"  ".strip()` da `""`, así que ese nombre se descarta. `"  ANA ".strip()` da `"ANA"`, que sí pasa; `lower()` lo convierte en `"ana"`. Si necesitas guardar el resultado de `strip()` para usarlo tanto en la condición como en la transformación, un bucle permite darle un nombre y usarlo dos veces.
```python
nombres = ["  ANA ", "  ", "ana"]
limpios = []
for nombre in nombres:
    limpio = nombre.strip()
    if limpio != "":
        limpios.append(limpio.lower())
print(limpios)
```

Esto muestra `['ana', 'ana']`: la lista conserva el duplicado. Una comprensión que produce lo mismo es `[nombre.strip().lower() for nombre in nombres if nombre.strip() != ""]`. En ella, `strip()` se ejecuta una vez en el filtro y otra al construir el resultado de cada nombre aceptado. El bucle guarda el texto limpio y evita repetir esa llamada.

## Diccionarios: guardar un valor por clave

Una comprensión de diccionario escribe `clave: valor` antes del `for`. Aquí `for nombre, puntos in pares` separa cada par en un nombre y un puntaje. El nombre se usa como clave y el puntaje como valor.

```python
pares = [("Ana", 2), ("Luz", 1), ("Ana", 3)]
puntos_por_nombre = {nombre: puntos for nombre, puntos in pares}
print(puntos_por_nombre)
```

[Recorrido de diccionarios](../walkthroughs/comportamiento-python-comprensiones-orden-diccionarios.json)

La primera vez que aparece `"Ana"`, se guarda `2`. Cuando aparece otra vez, se guarda `3` bajo la misma clave. El valor anterior se reemplaza: los puntajes no se suman. Para conservar solo pares con un puntaje positivo, añade `if puntos > 0` al final. Se evalúa antes de incorporar el par. Si agregas `("Ana", 0)` al final, el filtro descarta ese par y conserva el `3` anterior. Si primero construyes el diccionario sin filtro y después eliminas los valores no positivos, pierdes la clave `"Ana"`: el `0` ya reemplazó al `3`.

## Conjuntos: conservar valores distintos

Una comprensión de conjunto usa llaves como la de diccionario, pero escribe una sola expresión, sin `:`. Aquí cada etiqueta se convierte a minúsculas. Si el resultado ya está en el conjunto, no se añade una segunda vez.

```python
etiquetas = ["Luna", "luna", "Sol"]
unicas = {etiqueta.lower() for etiqueta in etiquetas}
print("luna" in unicas, len(unicas))
```

[Recorrido de conjuntos](../walkthroughs/comportamiento-python-comprensiones-orden-conjuntos.json)

La salida es `True 2`: `"luna"` está presente y hay dos valores distintos. No leas el conjunto como una lista ordenada. Si además quieres quitar espacios y omitir etiquetas vacías, puedes usar `etiqueta.strip().lower()` como expresión y `if etiqueta.strip() != ""` como filtro. Si repetir `strip()` dificulta la lectura, usa un bucle y guarda la etiqueta limpia en un nombre.

Si la entrada está vacía, una comprensión de lista produce `[]`, una de diccionario produce `{}` y una de conjunto produce `set()`. Las llaves vacías `{}` por sí solas crean un diccionario.
