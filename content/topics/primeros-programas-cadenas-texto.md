# Cadenas de texto: caracteres, índices y cortes

El nombre `"Ana María"` es una cadena de texto (`str`). Sus caracteres están en orden. El espacio entre `Ana` y `María` también cuenta como un carácter.

```python
nombre = "Ana María"
inicial = nombre[0]
primer_nombre = nombre[:3]
print(inicial)
print(primer_nombre)
```

[Recorrido paso a paso](../walkthroughs/primeros-programas-cadenas-texto.json)

## Leer un carácter

Un **índice** indica la posición de un carácter. En Python se empieza a contar desde `0`: `nombre[0]` da `"A"`, `nombre[1]` da `"n"` y `nombre[3]` da `" "`, un espacio. Si intentas leer una posición que no existe, como `nombre[9]`, Python produce un `IndexError`.

## Tomar un tramo

Un **corte** selecciona varios caracteres. En `nombre[0:3]`, Python empieza en el índice `0` y se detiene **antes** del `3`. El resultado es `"Ana"`: el espacio queda fuera. Si dejas el inicio en blanco, `nombre[:3]` hace lo mismo que `nombre[0:3]`.

Antes de probarlo, predice: ¿qué devolvería `nombre[4:]`? Cuando omites el final, el corte sigue hasta el último carácter.
