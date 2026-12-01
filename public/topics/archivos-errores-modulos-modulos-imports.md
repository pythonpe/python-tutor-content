# Módulos e imports

Un módulo es un archivo con nombres que puedes reutilizar. `import statistics` hace disponible el nombre `statistics`; así llamas a `statistics.median()` y queda claro de qué módulo viene la función.

```python
import statistics

puntajes = [10, 18, 14]
centro = statistics.median(puntajes)
print(centro)
```

[Recorrido paso a paso](../walkthroughs/archivos-errores-modulos-modulos-imports.json)

También puedes importar nombres concretos. `from datetime import date, timedelta` deja `date` y `timedelta` disponibles sin escribir `datetime.` delante. `date.fromisoformat()` convierte una fecha como texto en un valor de fecha; al sumarle `timedelta(days=1)`, Python calcula el día siguiente incluso si cambia el mes o el año. `isoformat()` vuelve a producir el texto `AAAA-MM-DD`.

```python
from datetime import date, timedelta

inicio = date.fromisoformat("2025-12-31")
siguiente = inicio + timedelta(days=1)
print(siguiente.isoformat())
```

La salida es `2026-01-01`. Estas operaciones son las que usarás en el ejercicio de fechas.

Un archivo propio también puede ser un módulo. Guarda este primer ejemplo como `calculos.py`:

```python
def doble(numero):
    return numero * 2

if __name__ == "__main__":
    print(doble(7))
```

Si ejecutas `calculos.py` directamente, Python le da a `__name__` el valor `"__main__"` y se imprime `14`. La condición reserva esa demostración para la ejecución directa.

Ahora guarda este segundo ejemplo en la misma carpeta como `programa.py`:

```python
import calculos

print(calculos.doble(7))
```

Al ejecutar `programa.py`, `import calculos` carga las definiciones del otro archivo, pero allí `__name__` vale `"calculos"`, no `"__main__"`; por eso no se ejecuta la demostración del módulo. La función `calculos.doble()` sí queda disponible y el programa imprime `14`.

> [!TIP]
> Al leer `modulo.funcion()`, identifica primero el módulo y luego la función que se está usando.
