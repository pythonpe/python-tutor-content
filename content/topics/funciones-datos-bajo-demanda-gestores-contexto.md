# Gestores de contexto y recursos

Un gestor de contexto representa algo que preparas al entrar y liberas al salir. Ya usaste uno con with open(...). Puedes crear el tuyo con contextlib.contextmanager.

El código antes de yield prepara el recurso. Pon la limpieza en finally para que se ejecute incluso si el bloque con with falla.

```python
from contextlib import contextmanager

@contextmanager
def sesion(eventos):
    eventos.append("abrir")
    try:
        yield
    finally:
        eventos.append("cerrar")

eventos = []
with sesion(eventos):
    eventos.append("usar")
print(" → ".join(eventos))
```

[Recorrido paso a paso](../walkthroughs/funciones-datos-bajo-demanda-gestores-contexto.json)

> [!TIP]
> Si el recurso debe quedar limpio incluso tras un error, coloca esa limpieza dentro de finally.
