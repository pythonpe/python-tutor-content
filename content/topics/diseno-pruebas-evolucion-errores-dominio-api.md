# Errores de dominio y límites de la API

La sala ya está reservada de 9 a 11. Pedirla de 10 a 12 tiene sentido, pero no hay sitio en la agenda. Pedirla de 12 a 12 es distinto: las horas se entienden, pero no forman un intervalo de duración positiva. Y con `""` ni siquiera hay una hora que comparar.

## Qué decide el motor y qué responde la API

`reservar()` trabaja con horas enteras. Si el fin no es posterior al inicio, lanza `IntervaloInvalido`, una excepción propia que hereda de `ValueError`. Eso permite distinguir este incumplimiento del contrato de otros `ValueError`.

Si el intervalo es válido, basta con que `se_cruzan()` devuelva `True` para una reserva: `any()` detecta ese cruce y el motor devuelve `False`. Es un rechazo previsto por una regla del dominio, no un fallo de Python. Si `nuevo` es `(11, 12)` y `existente` es `(9, 11)`, la primera comparación de `se_cruzan()` es `11 < 11`: da `False`. Los turnos se tocan, pero no se cruzan. Solo si la duración es positiva y no hay cruces, el motor añade la reserva y devuelve `True`.

`solicitar_reserva()` es la frontera de la API: recibe dos textos, los convierte con `int()` y devuelve un código que quien llama puede interpretar. Aquí la API es una función de Python; no hace falta un servidor HTTP. El primer `try` solo cubre la conversión: si falla, se devuelve `"entrada_invalida"` sin llamar al motor. El segundo traduce únicamente `IntervaloInvalido` a `"intervalo_invalido"`. Cuando el motor devuelve un booleano, la frontera lo traduce a `"reservado"` u `"ocupado"`.

```python
class IntervaloInvalido(ValueError):
    pass


def se_cruzan(a, b):
    return a[0] < b[1] and b[0] < a[1]


def reservar(inicio, fin, reservas):
    if inicio >= fin:
        raise IntervaloInvalido("El fin debe ser posterior al inicio")
    nuevo = (inicio, fin)
    if any(se_cruzan(nuevo, existente) for existente in reservas):
        return False
    reservas.append(nuevo)
    return True


def solicitar_reserva(inicio_texto, fin_texto, agenda):
    try:
        inicio = int(inicio_texto)
        fin = int(fin_texto)
    except ValueError:
        return "entrada_invalida"

    try:
        guardada = reservar(inicio, fin, agenda)
    except IntervaloInvalido:
        return "intervalo_invalido"

    return "reservado" if guardada else "ocupado"


agenda = [(9, 11)]
solicitud = ("12", "12")
respuesta = solicitar_reserva(solicitud[0], solicitud[1], agenda)
print(respuesta)
print(agenda)
```

[Recorrido paso a paso](../walkthroughs/diseno-pruebas-evolucion-errores-dominio-api.json)

Con `("12", "12")`, la conversión funciona. `reservar()` lanza la excepción antes de llegar a `append()` y la asignación a `guardada` no se completa. El `except IntervaloInvalido` devuelve el código público sin copiar el mensaje de la excepción. Los dos `print()` muestran `intervalo_invalido` y `[(9, 11)]`, en ese orden.

Cambia solo `solicitud` y vuelve a ejecutar. Cada ejecución empieza con la agenda original:

| Textos de inicio y fin | Código público | Agenda final |
| --- | --- | --- |
| `("", "12")` | `entrada_invalida` | `[(9, 11)]` |
| `("10", "12")` | `ocupado` | `[(9, 11)]` |
| `("11", "12")` | `reservado` | `[(9, 11), (11, 12)]` |

> [!TIP]
> Devuelve un código público fijo en vez de `str(error)`. Así puedes cambiar el diagnóstico interno sin obligar a quien llama a interpretar un mensaje de Python.

No conviertas un fallo inesperado del motor en `"ocupado"` ni en `"entrada_invalida"`. Esta función deja que se propague; una aplicación con una frontera HTTP podría registrar el detalle de forma interna y devolver una respuesta genérica, sin publicar la excepción ni su traza.
