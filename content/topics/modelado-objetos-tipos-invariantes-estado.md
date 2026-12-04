# Invariantes y transiciones de estado

Un taller ofrece dos cupos. Puede quedarse sin cupos, pero no puede tener menos de cero ni más de los que ofreció al inicio. La regla es `0 <= disponibles <= capacidad`: ambos extremos están incluidos. Es un **invariante** porque debe cumplirse al crear el objeto y después de cada intento de reserva, se acepte o no.

`Cupos` empieza con todos sus cupos disponibles. El método `reservar()` primero comprueba que la cantidad sea un entero positivo y no supere los cupos disponibles. Si pasa esa comprobación, el descuento es la **transición de estado**: cambia el valor de `self.disponibles` en el mismo objeto. El método devuelve `True` o `False` para indicar si aceptó la reserva; el número de cupos queda guardado en `self.disponibles`.

```python
class Cupos:
    def __init__(self, capacidad):
        if type(capacidad) is not int or capacidad < 0:
            raise ValueError("Capacidad inválida")
        self.disponibles = capacidad

    def reservar(self, cantidad):
        if type(cantidad) is not int or not 0 < cantidad <= self.disponibles:
            return False
        self.disponibles -= cantidad
        return True

taller = Cupos(2)
primera_aceptada = taller.reservar(2)
segunda_aceptada = taller.reservar(1)
print(primera_aceptada, segunda_aceptada, taller.disponibles)
```

[Recorrido paso a paso](../walkthroughs/modelado-objetos-tipos-invariantes-estado.json)

La primera solicitud pide justo lo que queda: devuelve `True` y deja cero cupos. La segunda pide un cupo cuando ya no queda ninguno: `return False` termina la llamada antes del descuento. Había cero cupos antes del rechazo y quedan cero después. Por eso `print()` muestra `True False 0`.

El `if` pregunta si hay un motivo para **rechazar**, no para aceptar. Si la cantidad es válida, la condición da `False` y Python salta el `return False`. Restar una cantidad positiva que no supera lo disponible deja el resultado entre cero y el valor anterior; por eso el descuento conserva el invariante.

Prueba a insertar `print(taller.disponibles)` entre las dos llamadas. Con la primera solicitud de dos cupos, ese número es el estado justo antes del rechazo: compáralo con el último número de la salida. Luego cambia solo la primera solicitud a un cupo y predice el número intermedio y el retorno de la segunda llamada.

La cantidad cero también se rechaza, aunque haya cupos: la condición exige `0 < cantidad`. Una cantidad negativa, si se descontara, aumentaría los cupos. La comprobación `type(cantidad) is not int` rechaza todo valor que no sea exactamente de tipo `int`, incluidos los booleanos. El invariante se preserva al crear el objeto y operar con `reservar()`; Python no impide que otro código reasigne directamente `disponibles` y rompa la regla.

Una función también puede calcular el nuevo estado **sin modificar un objeto**. Si recibe `saldo` y `cantidad` como enteros, puede devolver `saldo - cantidad` cuando `0 < cantidad <= saldo`, o el `saldo` original si no procede el descuento. Y si el estado es un texto, puede devolver `"confirmada"` solo cuando recibe `"pendiente"`, o devolver el `estado` recibido en los demás casos. En ambos ejemplos el retorno es el estado resultante, no una señal de éxito.
