# Unicode y `bytes`

Si vas a enviar `"café"` a un sistema que espera bytes, ¿cuántos bytes necesitas? El texto tiene cuatro caracteres, pero en UTF-8 necesita cinco bytes.

En Python, `"café"` es un `str`: una cadena de texto. `saludo.encode("utf-8")` lo convierte en `bytes`, una secuencia de bytes. UTF-8 usa un byte para cada una de las letras `c`, `a` y `f`, y dos para `é`: `C3` y `A9` en hexadecimal. En una cadena, `len()` cuenta puntos de código Unicode (aquí, uno por letra); en `bytes`, cuenta bytes.

```python
saludo = "café"
paquete = saludo.encode("utf-8")
print(len(saludo), len(paquete))
recuperado = paquete.decode("utf-8")
print(recuperado)
```

[Recorrido paso a paso](../walkthroughs/comportamiento-python-unicode-bytes.json)

La primera línea de salida es `4 5`. En `paquete.decode("utf-8")`, el método toma los bytes del paquete y devuelve un `str`. Como usamos la misma codificación, recuperamos `"café"`. Antes de ejecutar otra vez, predice las longitudes si cambias solo `"café"` por `"cafe"`.

## Dos resultados al decodificar

Imagina dos lecturas: los bytes de `"café"` como `"latin-1"` y `b"\xff"` como UTF-8. Antes de seguir, predice cuál devuelve texto y cuál lanza un error.

Los bytes de `"café"` son UTF-8 válido. Si los lees como `"latin-1"`, Python devuelve `"cafÃ©"` sin lanzar una excepción: esa codificación interpreta `C3` y `A9` por separado. En cambio, cuando intentas leer `b"\xff"` (un solo byte, `FF` en hexadecimal) como UTF-8, ese byte no es válido en esa codificación. Python lanza `UnicodeDecodeError` y el `except` captura ese error.

```python
paquete = "café".encode("utf-8")
print(paquete.decode("latin-1"))

try:
    print(b"\xff".decode("utf-8"))
except UnicodeDecodeError:
    print("No es UTF-8 válido")
```

Que `decode()` no falle no garantiza que hayas recuperado el texto original. Usa la codificación con la que se generaron los bytes.
