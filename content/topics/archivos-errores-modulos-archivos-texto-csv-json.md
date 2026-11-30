# Lectura y escritura de texto, CSV y JSON

Un archivo de texto puede guardar líneas simples. CSV organiza datos en filas y columnas. JSON conserva estructuras como listas y diccionarios. En el Tutor puedes practicar creando los archivos dentro del ejercicio.

Usa with al abrir un archivo y especifica UTF-8 para manejar tildes. csv.DictReader interpreta las filas según el encabezado. Con json puedes pasar de datos de Python a texto y recuperarlos después.

```python
import json

with open("/tmp/tutor-demo-nota.json", "w", encoding="utf-8") as archivo:
    json.dump({"nota": 17}, archivo)

with open("/tmp/tutor-demo-nota.json", encoding="utf-8") as archivo:
    datos = json.load(archivo)

print(datos["nota"])
```

[Recorrido paso a paso](../walkthroughs/archivos-errores-modulos-archivos-texto-csv-json.json)

> [!TIP]
> Separa cada ejemplo en dos partes. Primero guarda el archivo y luego comprueba que puedes leer los mismos datos.
