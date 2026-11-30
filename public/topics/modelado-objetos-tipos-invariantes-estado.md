# Invariantes y transiciones de estado

Una invariante es una regla que debe seguir siendo cierta. Por ejemplo, los cupos disponibles deben quedar entre 0 y la capacidad. Revisa el cambio antes de modificar el estado.

Una transición indica cuándo se puede pasar de un estado a otro. Por ejemplo, una reserva pendiente puede confirmarse una vez. Puedes representar los estados y dejar que los métodos acepten solo los cambios válidos.

```python
cupos = 2

def reservar(disponibles, cantidad):
    if 0 < cantidad <= disponibles:
        return disponibles - cantidad
    return disponibles

cupos = reservar(cupos, 2)
cupos = reservar(cupos, 1)
print(cupos)
```

[Recorrido paso a paso](../walkthroughs/modelado-objetos-tipos-invariantes-estado.json)

> [!TIP]
> Cuando una operación se rechaza, prueba también que el estado anterior sigue intacto.
