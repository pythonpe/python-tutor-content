# Dobles de prueba y pruebas de integración

Una alerta depende de la fecha de hoy. Si la prueba consulta el reloj real, el mismo caso puede cambiar de resultado mañana. En vez de pasar una fecha, pasa una función `hoy` que el programa pueda llamar cuando la necesite. Cada expresión `lambda` del ejemplo crea una función sin argumentos que devuelve la fecha elegida.

```python
from datetime import date

def vencida(fecha_limite, hoy):
    return hoy() > fecha_limite

limite = date(2026, 4, 10)
print(vencida(limite, lambda: date(2026, 4, 10)))
print(vencida(limite, lambda: date(2026, 4, 11)))
```

La primera llamada devuelve `False`: hoy coincide con el límite. La segunda devuelve `True`: el límite ya pasó. La función de fecha fija es un **doble de prueba**: ocupa el lugar de `date.today`, pero devuelve la fecha que elegimos. Así probamos la regla de `vencida()` por separado, no el reloj real.

Para agregar un recordatorio usamos otra regla: su fecha debe ser posterior a hoy. La **prueba de integración** cruza una frontera concreta: `agregar_recordatorio()` llama a la implementación real de `guardar()`, que escribe en una lista. Solo el reloj sigue siendo un doble; no hay archivos ni bases de datos en esta prueba.

```python
from datetime import date

def agregar_recordatorio(texto, fecha, hoy, guardar):
    if fecha <= hoy():
        return False
    guardar(texto, fecha)
    return True

hoy = lambda: date(2026, 4, 10)
almacen = []
def guardar(texto, fecha):
    almacen.append((texto, fecha))

rechazado = agregar_recordatorio("estudiar", date(2026, 4, 10), hoy, guardar)
assert rechazado is False and almacen == []
aceptado = agregar_recordatorio("estudiar", date(2026, 4, 12), hoy, guardar)
assert aceptado is True and almacen == [("estudiar", date(2026, 4, 12))]
print(rechazado, aceptado, almacen)
```

[Recorrido paso a paso](../walkthroughs/diseno-pruebas-evolucion-dobles-integracion.json)

El primer `assert` comprueba el caso de error: el servicio devuelve `False` y la lista sigue vacía. El segundo exige `True` y exactamente un registro con el texto y la fecha futuros. Si falla alguna comprobación, Python lanza `AssertionError` antes de llegar a `print()`.



Imagina que `guardar()` añadiera `(fecha, texto)` en vez de `(texto, fecha)`. Una prueba unitaria que sustituya `guardar()` por un doble y compruebe solo que recibió los argumentos correctos podría pasar: esa llamada no cambia. La prueba de integración falla porque revisa lo que el código real dejó en `almacen`.

> [!TIP]
> Para comprobar la escritura, mira qué quedó guardado, no solo si el servicio devolvió `True`. El servicio puede aceptar un recordatorio y el almacenamiento aun así guardar los campos al revés.