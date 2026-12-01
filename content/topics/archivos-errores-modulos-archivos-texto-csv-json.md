# Archivos de texto

Quieres guardar un recordatorio para el próximo día de clase. Una cadena como `"Traer cartón"` es el mensaje que tienes ahora en el programa. Para guardar ese texto y volver a leerlo, necesitas un archivo.

`open()` abre el archivo indicado por la ruta. El modo `"w"` abre para escribir: crea el archivo si no existe o lo vacía si ya existe. El modo `"r"` abre para leer y necesita que el archivo exista. Usa `encoding="utf-8"` al escribir y al leer para que se interpreten igual caracteres como `ó`.

En `with open(...) as archivo:`, `archivo` es el nombre que usas para trabajar con el archivo abierto. Al salir de las líneas con sangría del bloque `with`, Python cierra el archivo automáticamente; no lo borra.

```python
ruta = "/tmp/tutor-recordatorio.txt"
with open(ruta, "w", encoding="utf-8") as archivo:
    archivo.write("Traer cartón")

with open(ruta, "r", encoding="utf-8") as archivo:
    mensaje = archivo.read()

print(mensaje)
```

[Recorrido paso a paso](../walkthroughs/archivos-errores-modulos-archivos-texto-csv-json.json)

`archivo.write()` guarda la cadena en el archivo. Luego abrimos la misma ruta en modo `"r"`: `archivo.read()` devuelve el texto como una cadena y la asignación lo guarda en `mensaje`. `print(mensaje)` muestra `Traer cartón`, no el nombre del archivo.

En el Tutor, `/tmp/tutor-recordatorio.txt` está en el sistema de archivos virtual de Python, no en la carpeta de descargas de tu equipo. El ejemplo escribe y lee en la misma ejecución.
