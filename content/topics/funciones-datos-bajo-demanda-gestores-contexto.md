# Gestores de contexto y recursos

Quieres quedarte con la primera línea sin leer las demás. `StringIO` permite practicar con un flujo de texto en memoria: no abre ni crea un archivo en el equipo. Ya sabe trabajar con `with`, así que no tienes que llamar a `close()` tú mismo. Fíjate en los dos `print()`: uno consulta si el flujo está cerrado y el otro muestra el texto que guardaste.

```python
from io import StringIO

with StringIO("árbol\nhoja\n") as archivo:
    primera = archivo.readline().rstrip("\r\n")

print(archivo.closed)
print(primera)
```

`readline()` devuelve una sola línea, incluido su fin de línea si lo hay. `rstrip("\r\n")` quita los caracteres `\r` y `\n` del final, sin quitar los espacios finales. Al salir del bloque, el flujo se cierra. El primer `print()` muestra `True`: `archivo` sigue nombrando el flujo, pero ya no puedes leer de él. El segundo muestra `árbol`: `primera` guarda una cadena que sigue disponible. Cerrar el flujo no borra el texto que ya obtuviste.

Si tienes una ruta a un archivo de texto, puedes usar `with open(ruta, encoding="utf-8") as archivo:` con la misma línea de lectura. En el ejercicio, el Tutor prepara archivos en el sistema de archivos virtual de Python, no en el disco de tu equipo. Si quieres devolver la primera línea desde una función, puedes hacerlo con `return` dentro de `with`: el archivo se cierra antes de que quien llamó a la función reciba el resultado.

## Qué hace el gestor al salir

Un gestor de contexto define qué pasa al entrar en `with` y al salir de él. `@contextmanager` permite escribir ese protocolo con un generador que hace `yield` una sola vez. La llamada a `abrir(...)` devuelve el gestor, pero aún no ejecuta el cuerpo del generador. Al entrar en `with`, el gestor ejecuta el generador hasta `yield recurso`. El generador queda en pausa y `as archivo` le da al mismo flujo un nombre para usarlo en el bloque. Al salir, el control vuelve al gestor. En este caso, `finally` ejecuta `recurso.close()` tanto si el bloque termina normalmente como si lanza un error.

```python
from contextlib import contextmanager
from io import StringIO

@contextmanager
def abrir(texto):
    recurso = StringIO(texto)
    try:
        yield recurso
    finally:
        recurso.close()

provocar_error = False
try:
    with abrir("árbol\nhoja\n") as archivo:
        primera = archivo.readline().rstrip("\r\n")
        if provocar_error:
            raise ValueError("fallo")
except ValueError:
    print("Error recibido")
print(archivo.closed)
print(primera)
```

[Recorrido paso a paso](../walkthroughs/funciones-datos-bajo-demanda-gestores-contexto.json)

Con `provocar_error = False`, la salida es `True` y luego `árbol`. Si cambias solo `False` por `True`, el bloque lanza `ValueError` después de guardar `primera`. El gestor cierra el flujo antes de que el `except` externo reciba el error. Esta vez se imprime `Error recibido` antes de `True` y `árbol`. La asignación a `primera` ya ocurrió cuando se lanzó el error, por eso el texto está disponible en ambos casos.

En el recorrido con error, detente justo después del cierre. ¿Qué valor guarda `primera` en ese instante? ¿Se ha mostrado ya ese valor en la salida? Avanza para comprobar cuándo aparece.

El mismo patrón sirve para una sesión que registra eventos en una lista: agrega el evento de entrada antes de `yield` y el de salida en `finally`. Si el bloque no necesita recibir un objeto con `as`, `yield` puede ir sin valor. No captures el error dentro del gestor si quieres que llegue a quien usa `with`.
