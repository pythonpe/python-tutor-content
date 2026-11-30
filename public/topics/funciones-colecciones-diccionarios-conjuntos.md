# Diccionarios y conjuntos

Un diccionario asocia claves con valores. Puedes ajustar la cantidad de un producto con stock["pan"] = 4. Con get() puedes dar un valor por defecto cuando falta una clave.

Un conjunto guarda elementos únicos. Úsalo para saber si algo ya apareció o para quedarte con una copia de cada valor sin depender del orden.

```python
frecuencias = {}
for grupo in ["A", "B", "A"]:
    frecuencias[grupo] = frecuencias.get(grupo, 0) + 1
print(frecuencias["A"])
```

[Recorrido paso a paso](../walkthroughs/funciones-colecciones-diccionarios-conjuntos.json)

> [!TIP]
> Usa un diccionario para contar por categoría y un conjunto si solo necesitas saber qué categorías aparecen.
