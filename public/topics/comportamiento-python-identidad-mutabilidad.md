# Identidad, igualdad y mutabilidad

Dos listas de cursos pueden tener el mismo contenido sin ser la misma lista. `==` compara sus elementos; `is` comprueba si los dos nombres apuntan al mismo objeto.

```python
primera = ["Mate", "Historia"]
segunda = ["Mate", "Historia"]
print(primera == segunda, primera is segunda)
```

Se muestra `True False`: las listas son iguales, pero cada expresión entre corchetes creó su propia lista.

## Cambiar la lista o cambiar el vínculo

Con `otra = original` no creas una segunda lista. Los dos nombres apuntan al mismo objeto. Como una lista es mutable, `otra.append("b")` modifica ese objeto sin cambiar a qué lista apunta ninguno de los dos nombres.

```python
original = ["a"]
otra = original
otra.append("b")
print(original, otra, otra is original)
```

[Recorrido paso a paso](../walkthroughs/comportamiento-python-identidad-mutabilidad.json)

En **Mutar la lista**, tanto `original` como `otra` muestran `["a", "b"]`, y `otra is original` da `True`. En **Reasignar el nombre**, cambia una sola línea: `otra = ["b"]`. Esa expresión crea otra lista y la asignación vincula `otra` con ella. `original` sigue apuntando a `["a"]`, y `otra is original` ahora da `False`.

> [!TIP]
> Compara valores con `==`. Usa `is` para preguntar si se trata del mismo objeto, por ejemplo al comprobar `valor is None`.
