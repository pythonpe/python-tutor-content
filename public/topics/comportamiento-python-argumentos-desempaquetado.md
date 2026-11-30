# Argumentos por defecto y desempaquetado

Un parámetro con valor por defecto permite omitir un argumento. Python evalúa ese valor al definir la función. Si usas una lista como valor por defecto, varias llamadas pueden terminar compartiéndola. Usa None y crea la lista dentro cuando haga falta.

En una llamada, *datos reparte una secuencia en argumentos posicionales y **opciones reparte un diccionario por nombre. En la definición, un * aislado indica que lo siguiente se pasa por nombre.

```python
def registrar(tarea, lista=None):
    if lista is None:
        lista = []
    lista.append(tarea)
    return lista

print(registrar("leer"))
print(registrar("escribir"))
```

[Recorrido paso a paso](../walkthroughs/comportamiento-python-argumentos-desempaquetado.json)

> [!TIP]
> Si el valor por defecto debe ser una lista nueva cada vez, créala dentro de la función.
