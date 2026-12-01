# Archivos CSV

Para anotar compras, una frase suelta no basta: necesitas distinguir qué compraste y cuánto costó. CSV guarda una tabla como texto. En este ejemplo la primera línea, `item,monto`, es el **encabezado**: le pone nombre a cada columna. La línea `pan,7` es una fila de datos.

`import csv` permite usar las herramientas que trae Python para leer y escribir ese formato. `csv.writer(archivo)` prepara un escritor, y cada llamada a `writerow()` guarda una fila. Para un archivo CSV, abre con `newline=""` y deja que el módulo `csv` maneje los saltos de línea.

```python
import csv

ruta = "/tmp/tutor-compras.csv"
with open(ruta, "w", encoding="utf-8", newline="") as archivo:
    escritor = csv.writer(archivo)
    escritor.writerow(["item", "monto"])
    escritor.writerow(["pan", 7])

with open(ruta, "r", encoding="utf-8", newline="") as archivo:
    lector = csv.DictReader(archivo)
    for fila in lector:
        monto = int(fila["monto"])
        print(monto)
```

[Recorrido paso a paso](../walkthroughs/archivos-errores-modulos-archivos-csv.json)

Al leer, `csv.DictReader()` usa el encabezado como claves y el `for` recibe un diccionario por cada fila de datos. La primera fila produce `{"item": "pan", "monto": "7"}`. Los campos llegan como cadenas: `fila["monto"]` vale `"7"`. `int()` lo convierte en `7`, un número que puedes sumar.

## Practicar sin crear un archivo

Si ya tienes el texto del CSV en una cadena, `io.StringIO()` permite que `csv.DictReader()` la lea como si fuera un archivo. La cadena sigue en memoria; no se crea ningún archivo. El `\n` del literal representa un salto de línea.

```python
import csv
import io

texto_csv = "item,monto\npan,7\n"
with io.StringIO(texto_csv) as entrada:
    for fila in csv.DictReader(entrada):
        print(int(fila["monto"]))
```

Ambos ejemplos muestran `7`. Si el texto solo tiene el encabezado, `DictReader` no entrega ninguna fila de datos y el `for` no ejecuta su cuerpo.
