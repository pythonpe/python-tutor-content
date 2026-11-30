# Comprensiones y ordenación con key

Una comprensión puede transformar y filtrar en una expresión. En [n * 2 for n in datos if n > 0], primero se seleccionan los positivos y luego se duplica cada seleccionado.

Con sorted(datos, key=...) puedes elegir una clave de orden. La función dada a key calcula qué comparar por cada elemento. Los elementos del resultado siguen siendo los originales.

```python
edades = [("Ana", 21), ("Luz", 19), ("Gil", 24)]
mayores = [par for par in edades if par[1] >= 20]
orden = sorted(mayores, key=lambda par: par[1])
print(orden)
```

[Recorrido paso a paso](../walkthroughs/comportamiento-python-comprensiones-orden.json)

> [!TIP]
> Si la comprensión combina demasiadas decisiones, escribe primero un bucle que puedas leer de corrido.
