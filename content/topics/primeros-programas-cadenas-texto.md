# Cadenas de texto y f-strings

Una cadena guarda caracteres en orden. El primer carácter tiene índice 0. Un corte como texto[0:3] toma los índices 0, 1 y 2. El límite de la derecha queda fuera.

Los métodos como strip() y lower() devuelven cadenas nuevas. Puedes usar una f-string para insertar el valor de una variable dentro de un mensaje.

```python
nombre = "  Ana  "
limpio = nombre.strip()
inicial = limpio[0]
print(f"Hola, {limpio} ({inicial})")
```

[Recorrido paso a paso](../walkthroughs/primeros-programas-cadenas-texto.json)

> [!TIP]
> Si quieres conservar el resultado de strip(), lower() u otro método, guárdalo.
