# Tipos, conversiones y entrada

Python distingue enteros como 3, números decimales como 3.5 y booleanos como True y False. El tipo define qué operaciones puedes usar con el valor.

Aunque escribas un número, input() devuelve una cadena. Usa int() para convertir texto a entero o float() para convertirlo a decimal. Por ejemplo, int("3") devuelve 3. Si el texto no representa un entero, esa conversión falla.

Para probar el ejemplo, escribe **19** cuando el programa lo pida.

```python
entrada = input()
edad = int(entrada)
print(edad + 1)
```

[Recorrido paso a paso](../walkthroughs/primeros-programas-tipos-conversiones.json)

> [!TIP]
> Antes de sumar una respuesta de input(), convierte el texto al tipo que necesitas.
