# Listas y tuplas

Una lista conserva el orden y te deja agregar, reemplazar o quitar elementos. Usa append() para agregar al final. Usa un índice para leer o reemplazar un elemento.

Una tupla también mantiene el orden. Sus posiciones quedan fijas una vez creada, así que sirve para representar un par como (fila, columna).

```python
asientos = ["A1", "A2"]
asientos.append("A3")
primero = asientos[0]
print(primero, len(asientos))
```

[Recorrido paso a paso](../walkthroughs/funciones-colecciones-listas-tuplas.json)

> [!TIP]
> El primer elemento tiene índice 0 y el último se puede consultar con -1.
