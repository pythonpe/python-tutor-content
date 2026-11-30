# Proyecto de integración: motor de reservas

Vas a reservar bloques de tiempo en una sala. Cada bloque usa un inicio incluido y un fin excluido. Así [9, 11) y [11, 12) son vecinos: una reserva termina justo cuando empieza la otra.

Antes de guardar, comprueba que el bloque nuevo tiene duración positiva y no choca con los existentes. Separa esas reglas del almacenamiento. Eso te deja probar el motor con una lista de ejemplo.

```python
def se_cruzan(a, b):
    return a[0] < b[1] and b[0] < a[1]

existente = (9, 11)
print(se_cruzan(existente, (10, 12)))
print(se_cruzan(existente, (11, 12)))
```

[Recorrido paso a paso](../walkthroughs/diseno-pruebas-evolucion-proyecto-reservas.json)

> [!TIP]
> Antes de guardar, prueba un bloque idéntico, uno contenido, uno vecino y uno con duración cero.
