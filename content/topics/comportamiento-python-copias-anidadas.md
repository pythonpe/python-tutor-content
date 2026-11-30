# Copias superficiales y profundas

Una copia superficial de una lista crea otra lista exterior. Los elementos se reutilizan. Si un elemento es a su vez una lista, ambos exteriores siguen apuntando a la misma lista interna.

Si necesitas aislar también los objetos internos, usa copy.deepcopy(). Si solo vas a cambiar una rama, puedes copiar esa parte y dejar el resto como está.

```python
original = [["A"], ["B"]]
copia = original.copy()
copia[0].append("C")
print(original[0])
```

[Recorrido paso a paso](../walkthroughs/comportamiento-python-copias-anidadas.json)

> [!TIP]
> Antes de copiar, señala qué nivel vas a cambiar y qué niveles pueden seguir compartidos.
