# Complejidad temporal y espacial

La complejidad describe cómo cambia el coste cuando crecen los datos. Si revisas cada uno de n elementos una vez, haces trabajo lineal, O(n). Comparar todos los pares suele requerir un trabajo cuadrático, O(n²).

El espacio también importa. Puedes contar elementos con un solo contador, o usar un conjunto que crece con la cantidad de valores distintos. Esa memoria extra puede ahorrar comparaciones.

```python
datos = [2, 7, 2]
vistos = set()
for dato in datos:
    vistos.add(dato)
print(len(vistos))
```

[Recorrido paso a paso](../walkthroughs/estructuras-algoritmos-complejidad.json)

> [!TIP]
> Cuenta cuántas veces visitas cada dato y cuántos datos extra conservas.
