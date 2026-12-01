# Validación y excepciones

Para una maqueta necesitas anotar cuántos cartones vas a usar. La respuesta llega como texto. Antes de aceptarla, tienes que saber si representa un entero y, si es así, si ese entero es mayor que cero.

| Texto | ¿Qué hace `int()`? | ¿Se acepta? |
| --- | --- | --- |
| `"4"` | Devuelve `4`. | Sí, porque `4` es mayor que cero. |
| `"0"` | Devuelve `0` sin error. | No: el número incumple la regla. |
| `"dos"` | Lanza `ValueError`. | No: el texto no se puede convertir. |

## Intentar la conversión y comprobar la cantidad

Dentro de `try` va la operación que puede fallar: `cantidad = int(texto)`. Python evalúa primero `int(texto)`. Si esa llamada lanza `ValueError`, la asignación no se completa y Python pasa al bloque `except ValueError:`. Nuestro bloque devuelve `None` para indicar que no hay una cantidad válida.

Si la conversión funciona, Python se salta el `except` y llega al `if`. No hace falta capturar una excepción para descartar `0`: ya tenemos un entero y podemos compararlo directamente.

```python
def cantidad_positiva(texto):
    try:
        cantidad = int(texto)
    except ValueError:
        return None

    if cantidad <= 0:
        return None
    return cantidad

texto = "4"
print(cantidad_positiva(texto))
```

[Compara las tres rutas](../walkthroughs/archivos-errores-modulos-validacion-excepciones.json)

Prueba cambiando `texto` a `"0"` y luego a `"dos"`. En los dos casos `print()` muestra `None`, pero por caminos distintos. Para `"0"`, se asigna `0` y el `if` lo descarta. Para `"dos"`, no se asigna ningún entero y el `return` del `except` termina la llamada antes del `if`. Capturar solo `ValueError` permite que otros errores queden visibles en lugar de confundirlos con una respuesta inválida.

## Comprobar antes de dividir

Para repartir un total entre varias personas ya tienes números. Si `personas` vale `0`, puedes detectarlo con un `if` **antes** de intentar la división.

```python
def por_persona(total, personas):
    if personas == 0:
        return None
    return total / personas

print(por_persona(9, 2))
print(por_persona(12, 0))
```

La primera llamada muestra `4.5`. La segunda muestra `None`: la función sale antes de ejecutar `/`, así que evita `ZeroDivisionError`.
