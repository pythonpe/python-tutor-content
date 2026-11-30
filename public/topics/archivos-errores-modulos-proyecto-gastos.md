# Proyecto de integración: gastos

Vas a procesar un CSV de gastos en céntimos. Cada fila tiene una categoría y un monto. El programa debe sumar los montos válidos y poder explicar por qué descartó una fila.

Divide el proyecto en dos funciones. Una decide si una fila es válida. La otra recorre el archivo y acumula los montos por categoría. Usar enteros facilita comprobar las sumas exactas.

```python
import csv
from io import StringIO

datos = "categoria,monto\nComida,500\nComida,350\nBus,200\n"
totales = {}
for fila in csv.DictReader(StringIO(datos)):
    categoria = fila["categoria"]
    monto = int(fila["monto"])
    totales[categoria] = totales.get(categoria, 0) + monto
print(totales)
```

[Recorrido paso a paso](../walkthroughs/archivos-errores-modulos-proyecto-gastos.json)

> [!TIP]
> Prueba primero una sola fila. Después agrega una categoría repetida y una fila inválida.
