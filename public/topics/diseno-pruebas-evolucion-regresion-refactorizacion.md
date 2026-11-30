# Pruebas de regresión y refactorización

Una prueba de regresión reproduce un error concreto. Comprueba primero que el caso falla con el código actual. Luego corrige la causa y conserva la prueba para detectar si el error vuelve.

Refactorizar es mejorar la estructura manteniendo el comportamiento acordado. Puedes extraer un helper, simplificar una condición o quitar duplicación. Ejecuta tus pruebas después de cada cambio.

```python
def gasto_valido(monto):
    return monto > 0

print(gasto_valido(1))
print(gasto_valido(0))
print(gasto_valido(-1))
```

[Recorrido paso a paso](../walkthroughs/diseno-pruebas-evolucion-regresion-refactorizacion.json)

> [!TIP]
> Guarda el caso más pequeño que reproduce un fallo y úsalo cada vez que cambies esa lógica.
