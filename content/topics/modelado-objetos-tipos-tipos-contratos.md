# Anotaciones y validación en los límites

En un registro de notas, Ana tiene `0` y Luz no figura. Si el formulario envía `123` en vez de un nombre, no queremos confundir ese dato inválido con una búsqueda sin resultado.

La firma declara que `notas` es un `dict[str, int]` (claves de texto y valores enteros) y que `nombre` es un `str`. La anotación de retorno `int | None` es una unión: indica que la función puede devolver un entero o `None`. Python no comprueba los argumentos ni el retorno solo porque estén anotados. Aquí, el cuerpo comprueba el nombre con `isinstance(nombre, str)`. Si esa comprobación da `False`, el `if not` entra en su bloque y `raise` interrumpe la llamada antes de consultar el diccionario.

```python
def buscar(notas: dict[str, int], nombre: str) -> int | None:
    if not isinstance(nombre, str):
        raise TypeError("El nombre debe ser texto")
    return notas.get(nombre)

notas = {"Ana": 0}
nombre = "Ana"
try:
    print(buscar(notas, nombre))
except TypeError as error:
    print(error)
```

[Recorrido paso a paso](../walkthroughs/modelado-objetos-tipos-tipos-contratos.json)

Prueba a cambiar solo el valor de `nombre`:

- Con `"Ana"`, `get()` encuentra la clave y `print()` muestra `0`. Cero es una nota, no una ausencia.
- Con `"Luz"`, el nombre pasa la validación. Como no hay clave, `get()` devuelve `None` y `print()` lo muestra.
- Con `123`, `buscar()` lanza `TypeError` sin llegar a `get()`. El `print()` del `try` no llega a ejecutarse: el `except` captura la excepción y muestra `El nombre debe ser texto`.

Si vas a decidir qué hacer con la nota devuelta, usa `nota is None` para detectar la ausencia. Tanto `0` como `None` se tratan como falsos en `if not nota`, así que esa condición no distingue los dos casos.

Deja `nombre = 123` y quita las dos líneas del `if` y el `raise` dentro de `buscar()`. La firma no cambia, pero ahora `get()` busca la clave `123`, no la encuentra y devuelve `None`. La validación que distinguía ambos casos estaba en el cuerpo, no en la anotación.

Cuando recibes datos de un formulario o un archivo, puedes validarlos antes de usarlos. En `buscar()` solo comprobamos el tipo de `nombre`; no revisamos las claves ni los valores de `notas`. En una función que decide si una clave es válida, puede convenir devolver `False` en vez de lanzar una excepción. Comprueba primero el tipo: si no es texto, devuelve `False` en ese momento. Solo si pasa esa comprobación puedes quitar los espacios de los bordes con `clave.strip()` y medir el resultado con `len()`; por ejemplo, `len(" Ana ".strip())` vale `3`.

La unión también sirve para una búsqueda dentro de una lista: `list[int]` describe una lista de enteros e `int | None` permite indicar que no encontraste ninguno que cumpla la condición.
