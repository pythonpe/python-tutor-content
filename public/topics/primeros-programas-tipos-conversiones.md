# Tipos, conversiones y entrada

Python distingue enteros como `3`, números decimales como `3.5` y booleanos como `True` y `False`. El tipo define qué operaciones puedes usar con el valor.

Aunque escribas un número, `input()` devuelve una cadena. Usa `int()` para convertir texto a entero o `float()` para convertirlo a decimal. Por ejemplo, `int("3")` devuelve `3`. Si el texto no representa un entero, esa conversión falla.

Para probar el ejemplo, escribe **19** cuando el programa lo pida.

```python
entrada = input()
edad = int(entrada)
print(edad + 1)
```

[Recorrido paso a paso](../walkthroughs/primeros-programas-tipos-conversiones.json)

## Qué pasa si mezclas tipos al sumar

Python puede sumar un entero (`int`) y un número decimal (`float`). Por ejemplo, `19 + 0.5` da `19.5`, un `float`.

En cambio, `19 + "1"` da un `TypeError`: `"1"` es una cadena de texto (`str`), aunque se vea como un número. Python no la convierte automáticamente. Si el texto representa un entero y quieres hacer una suma, conviértelo primero: `19 + int("1")` da `20`. Por eso el ejemplo usa `int(entrada)` antes de sumar `1`.

> [!TIP]
> Antes de sumar una respuesta de `input()`, convierte el texto al tipo que necesitas.
