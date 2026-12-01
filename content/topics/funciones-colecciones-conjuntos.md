# Conjuntos

Cambias estampas con tus amigos y quieres saber qué diseños tienes. Si tienes dos estampas de luna, el diseño `"luna"` solo necesita aparecer una vez en el registro. Un conjunto guarda valores distintos, sin asociarles un conteo.

```python
mis_disenos = set()
mis_disenos.add("luna")
mis_disenos.add("sol")
mis_disenos.add("luna")
print(len(mis_disenos))
print("luna" in mis_disenos)
print("estrella" in mis_disenos)
```

[Recorrido de las estampas](../walkthroughs/funciones-colecciones-conjuntos.json)

`set()` crea un conjunto vacío. Para eso no uses `{}`: esas llaves solas crean un diccionario vacío. Cada llamada a `add()` agrega un elemento si no estaba. La segunda llamada con `"luna"` deja el conjunto como estaba, así que `len(mis_disenos)` da `2`.

El operador `in` pregunta si un valor está en el conjunto. En el ejemplo, las dos consultas muestran `True` para `"luna"` y `False` para `"estrella"`. A diferencia de una lista, un conjunto no tiene posiciones que puedas consultar con `[0]`.

Si ya tienes una lista, puedes pasarla directamente a `set()`: `set(["luna", "sol", "luna"])` produce el mismo conjunto. La lista original conserva sus tres elementos. Si quisieras saber cuántas estampas tienes de cada diseño, usarías un diccionario de conteos: el conjunto solo te dice qué diseños tienes.
