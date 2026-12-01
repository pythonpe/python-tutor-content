# Listas y tuplas

Una lista y una tupla guardan varios valores en orden. Puedes leer cualquiera de las dos por índice, igual que una cadena. La diferencia aparece cuando quieres cambiar lo que guardaste.

## Listas: agregar y reemplazar

```python
asientos = ["A1", "A2"]
asientos.append("A3")
asientos[0] = "B1"
ultimo = asientos[-1]
print(ultimo, len(asientos))
```

[Recorrido de la lista](../walkthroughs/funciones-colecciones-listas-tuplas.json)

La lista empieza con dos asientos, en los índices `0` y `1`. `asientos.append("A3")` agrega un elemento al final. Ahora hay tres, y `"A3"` ocupa el índice `2`.

`asientos[0] = "B1"` reemplaza `"A1"`. No abre otra posición: el primer elemento cambia y la lista sigue teniendo tres. El índice `-1` lee el último elemento, sin importar cuántos haya, y `len(asientos)` cuenta los elementos. Por eso `print()` muestra `A3 3`.

## Tuplas: leer y construir otra

```python
punto = (2, 5)
invertido = (punto[1], punto[0])
print(punto, invertido)
```

[Recorrido de la tupla](../walkthroughs/funciones-colecciones-listas-tuplas-coordenadas.json)

`punto` guarda la fila y la columna de un asiento. `punto[0]` lee la fila (`2`) y `punto[1]` lee la columna (`5`). Puedes leer esos valores, pero no reemplazar un elemento de la tupla: `punto[0] = 3` produce un `TypeError`.

Para mostrar primero la columna, construye otra tupla: `(punto[1], punto[0])` toma primero `5` y luego `2`. `invertido` queda asociado a `(5, 2)` y `punto` sigue asociado a `(2, 5)`.

También puedes escribir `fila, columna = punto` para asignar los dos elementos a nombres en una sola línea. Se llama **desempaquetar**. Con esos nombres, la nueva tupla se escribe `(columna, fila)`.
