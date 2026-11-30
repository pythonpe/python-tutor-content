# Identidad, igualdad y mutabilidad

Dos listas pueden tener el mismo contenido y vivir como objetos distintos. == compara su contenido. is comprueba si estás mirando exactamente el mismo objeto.

Si escribes otra = original, los dos nombres señalan el mismo objeto. Si ese objeto es mutable, como una lista, ambos nombres ven los cambios.

```python
original = ["a"]
otra = original
otra.append("b")
print(original, otra is original)
```

[Recorrido paso a paso](../walkthroughs/comportamiento-python-identidad-mutabilidad.json)

> [!TIP]
> Usa == para comparar valores. Usa is cuando la identidad sea parte de la pregunta, como con None.
