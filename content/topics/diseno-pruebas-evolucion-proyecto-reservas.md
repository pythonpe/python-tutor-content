# Proyecto de integración: motor de reservas

Construirás un motor pequeño para reservar bloques de tiempo. Cada intervalo incluye su inicio y excluye su final: `[9, 11)` y `[11, 12)` son contiguos, no se solapan. Los ejercicios conservan el contrato `reservar(inicio, fin, cargar, guardar)`.

## Comprobar el solapamiento

Dos intervalos se cruzan cuando cada uno empieza antes de que termine el otro. Si solo comparten un extremo, el primer bloque termina justo cuando empieza el segundo.

```python
def se_cruzan(a, b):
    return a[0] < b[1] and b[0] < a[1]

existente = (9, 11)
print(se_cruzan(existente, (10, 12)))
print(se_cruzan(existente, (11, 12)))
```

La salida es `True` y luego `False`: la primera reserva comparte tiempo; la segunda solo toca el extremo.

## Validar antes de guardar

Una reserva necesita duración positiva: `inicio < fin`. El motor recibe las funciones `cargar()` y `guardar(reserva)` como dependencias. Así, la regla no depende de dónde viven los datos.

Antes de ejecutar, mira las dos llamadas al final del bloque. ¿Qué devuelve cada una y en cuál cambiará la agenda?

```python
def se_cruzan(a, b):
    return a[0] < b[1] and b[0] < a[1]

def reservar(inicio, fin, cargar, guardar):
    if inicio >= fin:
        return False
    nueva = (inicio, fin)
    if any(se_cruzan(nueva, existente) for existente in cargar()):
        return False
    guardar(nueva)
    return True

agenda = [(9, 11)]
aceptada = reservar(11, 12, lambda: agenda, agenda.append)
rechazada = reservar(10, 12, lambda: agenda, agenda.append)
print(aceptada, rechazada, agenda)
```

[Recorrido paso a paso](../walkthroughs/diseno-pruebas-evolucion-proyecto-reservas.json)

La salida es `True False [(9, 11), (11, 12)]`. La primera llamada guardó el bloque contiguo. En la segunda, `any()` deja de buscar al encontrar el conflicto con `(9, 11)`: no necesita comprobar `(11, 12)`. Aquí no hay un contador de plazas: para este recurso, un bloque ya ocupado no tiene cupo. Una reserva aprobada añade exactamente un par. Una rechazada no modifica la agenda. Si el inicio es igual o posterior al final, el motor rechaza la petición antes de consultar la agenda.

`lambda: agenda` entrega una función sin argumentos que devuelve la lista al llamarla. `agenda.append` entrega el método sin llamarlo: el motor le pasa el par cuando decide guardarlo. La lista vive en memoria; este ejemplo no escribe un archivo ni recupera reservas de una ejecución anterior.

> [!TIP]
> Al probar un rechazo, revisa tanto la agenda como las llamadas a `guardar()`. Una escritura seguida de una marcha atrás podría dejar la misma lista final, pero el registro de llamadas delataría la escritura.

## Refactorizar sin cambiar el contrato

Añade este bloque al final del programa anterior. La segunda versión extrae la búsqueda de conflictos a `hay_conflicto()`: le pasa el par nuevo y los bloques obtenidos de `cargar()`. Conserva el orden de las operaciones. La prueba observa el valor devuelto, la agenda final y las llamadas a las dependencias; usa una agenda nueva para cada caso y cada versión.

```python
def hay_conflicto(nueva, bloques):
    return any(se_cruzan(nueva, bloque) for bloque in bloques)


def reservar_refactorizada(inicio, fin, cargar, guardar):
    if inicio >= fin:
        return False
    nueva = (inicio, fin)
    if hay_conflicto(nueva, cargar()):
        return False
    guardar(nueva)
    return True


def observar(motor, inicio, fin, inicial):
    agenda = list(inicial)
    llamadas = []

    def cargar():
        llamadas.append("cargar")
        return agenda

    def guardar(bloque):
        llamadas.append(("guardar", bloque))
        agenda.append(bloque)

    resultado = motor(inicio, fin, cargar, guardar)
    return resultado, agenda, llamadas


for motor in (reservar, reservar_refactorizada):
    assert observar(motor, 9, 11, []) == (
        True, [(9, 11)], ["cargar", ("guardar", (9, 11))]
    )
    assert observar(motor, 11, 12, [(9, 11)]) == (
        True, [(9, 11), (11, 12)], ["cargar", ("guardar", (11, 12))]
    )
    assert observar(motor, 10, 12, [(9, 11)]) == (False, [(9, 11)], ["cargar"])
    assert observar(motor, 12, 12, []) == (False, [], [])
    assert observar(motor, 14, 13, []) == (False, [], [])

print("Ambas versiones cumplen los cinco casos")
```

Si una comprobación con `assert` falla, Python lanza `AssertionError` y no llega al mensaje final. Los cinco casos verifican el contrato en estas entradas, no en todas las posibles. Si más adelante quieres persistir las reservas en un archivo, cambia las dos funciones que recibe el motor y prueba ese almacenamiento por separado: guarda una reserva, vuelve a cargarla desde el archivo y comprueba que una petición que se solapa se rechaza sin volver a escribir. La prueba con lista no demuestra esa persistencia.