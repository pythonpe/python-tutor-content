# Archivos JSON

Para guardar un proyecto escolar quieres conservar la lista de materiales y saber si el proyecto está terminado. En Python puedes representar ambas cosas con un diccionario. JSON permite guardar esa estructura como texto y recuperarla después.

`import json` permite usar el módulo que se ocupa de la conversión. `json.dump(proyecto, archivo)` escribe el valor de Python como texto JSON en el archivo. En el ejemplo, `ensure_ascii=False` deja visible la `ó` de `cartón` en ese texto; seguimos abriendo el archivo con `encoding="utf-8"`.

```python
import json

ruta = "/tmp/tutor-proyecto.json"
proyecto = {"materiales": ["cartón", "colores"], "terminado": False}
with open(ruta, "w", encoding="utf-8") as archivo:
    json.dump(proyecto, archivo, ensure_ascii=False)

with open(ruta, "r", encoding="utf-8") as archivo:
    copia = json.load(archivo)

print(copia["materiales"][0])
```

[Recorrido paso a paso](../walkthroughs/archivos-errores-modulos-archivos-json.json)

Si lees el archivo con `read()`, obtienes una **cadena** con este contenido:

```json
{"materiales": ["cartón", "colores"], "terminado": false}
```

En el ejemplo se usa `json.load(archivo)` en lugar de `read()`. `load()` interpreta el texto y devuelve un **diccionario** con una lista. Fíjate en `false`: así se escribe en JSON; al cargarlo en Python vuelve a ser `False`. Por eso `copia["materiales"][0]` puede buscar primero la lista por su clave y luego tomar `"cartón"` por su índice.
