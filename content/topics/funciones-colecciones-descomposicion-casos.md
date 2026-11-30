# Descomposición y casos límite

Si tienes que resumir datos, empieza por definir una función que haga una cosa pequeña. Luego combínala con otras funciones. Por ejemplo, puedes separar la selección de datos del cálculo de su promedio.

Antes de escribir el bucle, piensa en casos que podrían complicar la tarea. ¿Qué devuelve tu función para una lista vacía? ¿Qué hace con un valor justo en el límite?

```python
def promedio(notas):
    if not notas:
        return None
    return sum(notas) / len(notas)

print(promedio([12, 16]))
print(promedio([]))
```

[Recorrido paso a paso](../walkthroughs/funciones-colecciones-descomposicion-casos.json)

> [!TIP]
> Escribe el resultado que esperas para dos entradas pequeñas antes de probar un caso grande.
