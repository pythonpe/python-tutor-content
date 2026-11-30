# Validación y excepciones

Algunas entradas se pueden comprobar con una condición. Por ejemplo, para un monto válido puedes exigir que sea mayor que cero. Otras operaciones pueden fallar en el intento, como convertir una palabra con int().

Usa try para la operación que podría fallar y except para el tipo concreto de error que sabes manejar. Así otros errores quedan visibles para depurarlos.

```python
texto = "dos"
try:
    cantidad = int(texto)
except ValueError:
    cantidad = None
print(cantidad)
```

[Recorrido paso a paso](../walkthroughs/archivos-errores-modulos-validacion-excepciones.json)

> [!TIP]
> Deja dentro del try solo las operaciones cuyos errores esperas manejar.
