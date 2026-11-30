# Pruebas unitarias y dobles de prueba

Una prueba prepara una entrada, ejecuta el código y compara su resultado con lo que esperabas. En unittest, una clase hereda de TestCase y sus métodos de prueba comienzan con test_.

Un doble de prueba reemplaza un colaborador por uno que controlas. Por ejemplo, puedes pasar una función que devuelve una fecha fija y comprobar qué hace tu programa sin depender del reloj.

```python
from unittest import TestCase

def tiene_cupo(reservados, capacidad):
    return reservados < capacidad

verificar = TestCase()
verificar.assertTrue(tiene_cupo(2, 3))
verificar.assertFalse(tiene_cupo(3, 3))
print("Dos casos comprobados")
```

[Recorrido paso a paso](../walkthroughs/diseno-pruebas-evolucion-unittest-dobles.json)

> [!TIP]
> Prueba el comportamiento observable. Una buena prueba sigue sirviendo si solo cambias cómo está escrito el cálculo.
