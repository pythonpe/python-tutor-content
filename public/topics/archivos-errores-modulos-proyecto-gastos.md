# Proyecto de integración: gastos

Vas a procesar un CSV de gastos en céntimos. Cada fila tiene una categoría y un monto. El programa suma los montos válidos y cuenta cuántas filas descarta; no conserva el motivo de cada descarte.

El ejemplo usa `StringIO` para mantener el CSV en memoria: no abre un archivo del equipo. `normalizar_fila` limpia y valida una fila; si no pasa las reglas, devuelve `None`. `resumir_gastos` recorre las filas, suma los montos válidos por categoría y lleva el contador de filas descartadas.

```python
import csv
from io import StringIO

def normalizar_fila(fila):
    categoria = (fila.get("categoria") or "").strip()
    if not categoria:
        return None

    try:
        monto = int(fila.get("monto") or "")
    except (ValueError, TypeError):
        return None

    if monto <= 0:
        return None
    return categoria, monto


def resumir_gastos(texto):
    totales = {}
    rechazadas = 0

    for fila in csv.DictReader(StringIO(texto)):
        resultado = normalizar_fila(fila)
        if resultado is None:
            rechazadas += 1
            continue

        categoria, monto = resultado
        totales[categoria] = totales.get(categoria, 0) + monto

    return totales, rechazadas


datos = "categoria,monto\nComida,500\nComida,350\nBus,200\nBus,error\n,80\nBus,0\n"
totales, rechazadas = resumir_gastos(datos)
print(totales)
print(rechazadas)
```

[Recorrido paso a paso](../walkthroughs/archivos-errores-modulos-proyecto-gastos.json)

Las dos filas de `Comida` muestran cómo el diccionario conserva el total anterior y le suma el nuevo monto. Las otras tres filas se descartan: una tiene un monto que no se puede convertir, otra no tiene categoría y la última tiene un monto que no es positivo. El contador permite saber que hubo tres rechazos, pero no cuál fue la causa de cada uno.
