# Limpiar texto y construir mensajes

El nombre `"  Ana María  "` tiene el mismo espacio entre las palabras que en el tema anterior, pero ahora también tiene dos espacios antes y dos después. Queremos limpiar los extremos y usar el nombre en un saludo.

```python
nombre = "  Ana María  "
limpio = nombre.strip()
mensajes = 2
saludo = f"Hola, {limpio}. Tienes {mensajes} mensajes."
print(saludo)
```

[Recorrido paso a paso](../walkthroughs/primeros-programas-limpiar-texto-mensajes.json)

## Limpiar sin perder el original

`strip()` es un **método** de las cadenas: lo llamas después de un punto, como en `nombre.strip()`. Devuelve `"Ana María"`: quita los espacios de los extremos y conserva el espacio del medio. `limpio` recibe el resultado; `nombre` sigue asociado a `"  Ana María  "`. Por eso `nombre[0]` da un espacio, mientras que `limpio[0]` da `"A"`.

Lo mismo ocurre con `lower()`: `limpio.lower()` devuelve `"ana maría"`, pero no cambia el valor de `limpio`. Si quieres usar ese resultado más adelante, asígnalo a un nombre, por ejemplo `minusculas = limpio.lower()`.

## Construir el saludo

La `f` antes de las comillas indica que es una **f-string**. Python evalúa lo que hay entre llaves e inserta su valor en el mensaje. En el ejemplo, `{limpio}` aporta `Ana María` y `{mensajes}` aporta `2`. No necesitas llamar a `str()` para insertar ese entero. Los puntos y el resto del texto quedan tal como los escribiste.

Formar `saludo` no muestra nada en pantalla. La última línea, `print(saludo)`, muestra `Hola, Ana María. Tienes 2 mensajes.`
