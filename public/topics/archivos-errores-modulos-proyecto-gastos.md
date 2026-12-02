# Proyecto de integración: gastos

Después de una feria escolar, tienes una tabla de gastos en céntimos. Quieres saber cuánto se gastó **por categoría** y cuántas filas no se pudieron usar. El programa cuenta los descartes, pero no guarda el motivo de cada uno. `StringIO()` permite leer la cadena del ejemplo como un CSV sin crear un archivo.

## Primero, comprobar una fila

`csv.DictReader()` entrega cada fila como un diccionario. Antes de sumar, `normalizar_fila()` comprueba que los campos estén presentes, limpia la categoría con `strip()` y convierte el monto con `int()`. Si todo está bien, devuelve una tupla `(categoria, monto)`; si no, devuelve `None`.

Prueba la función sola: `normalizar_fila({"categoria": " Comida ", "monto": "500"})` devuelve `("Comida", 500)`. Si le das `{"categoria": "Bus", "monto": "error"}`, `int()` lanza `ValueError` y la función devuelve `None`.

[1. Preparar una fila](../walkthroughs/archivos-errores-modulos-proyecto-gastos-preparar-fila.json)

En el CSV, `Bus` y `Bus,` no son iguales: para el encabezado `categoria,monto`, en el primer caso `DictReader` pone `None` en `monto` porque falta el campo. En el segundo pone `""` porque el campo está presente pero vacío. La primera comprobación descarta el campo ausente; el `except ValueError` se ocupa del texto que no se puede convertir, incluida la cadena vacía.

## Luego, resumir todas las filas

`resumir_gastos()` llama a `normalizar_fila()` en cada vuelta. Si recibe `None`, incrementa `rechazadas` y usa `continue` para volver al `for` sin tocar `totales`. Si recibe una tupla, separa la categoría y el monto. `totales.get(categoria, 0)` trae el total anterior, o `0` si la categoría todavía no está en el diccionario.

```python
import csv
from io import StringIO

def normalizar_fila(fila):
    categoria = fila.get("categoria")
    monto_texto = fila.get("monto")
    if categoria is None or monto_texto is None:
        return None

    categoria = categoria.strip()
    if categoria == "":
        return None

    try:
        monto = int(monto_texto)
    except ValueError:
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
        total_anterior = totales.get(categoria, 0)
        totales[categoria] = total_anterior + monto

    return totales, rechazadas


datos = "categoria,monto\n Comida ,500\nComida,350\nBus,error\n"
totales, rechazadas = resumir_gastos(datos)
print(totales)
print(rechazadas)
```

[2. Acumular y contar los descartes](../walkthroughs/archivos-errores-modulos-proyecto-gastos.json)

La primera fila deja `{'Comida': 500}`. La segunda suma `350` a esa misma clave. La tercera aumenta `rechazadas` a `1` sin cambiar el total. Al final, los dos `print()` muestran `{'Comida': 850}` y `1`, en líneas separadas.

## Probar otros casos

Prueba una entrada a la vez reemplazando la cadena de `datos`. Compárala con lo que devuelve `resumir_gastos()`:

| Cadena CSV | Resultado esperado |
| --- | --- |
| `"categoria,monto\nBus\n"` | `({}, 1)`: falta el monto. |
| `"categoria,monto\nBus,\n"` | `({}, 1)`: el monto está vacío. |
| `"categoria,monto\n,80\n"` | `({}, 1)`: falta una categoría válida. |
| `"categoria,monto\nBus,0\n"` | `({}, 1)`: el monto es un entero, pero no es positivo. |
| `"monto,categoria\n30,Otro\n"` | `({'Otro': 30}, 0)`: se leen las columnas por nombre. |
| `"categoria,monto\n"` | `({}, 0)`: el encabezado no cuenta como una fila de datos. |
