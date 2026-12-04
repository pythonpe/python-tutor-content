# Elegir colecciones según la operación

En la entrada de una feria, la pulsera `"B7"` se escanea dos veces. Para revisar qué pasó necesitas conservar los dos intentos y saber en qué orden llegaron. Una lista sirve para ese historial: convertirla en un conjunto borraría la diferencia entre un escaneo y dos.

Para decidir si una pulsera puede entrar, en cambio, solo importa la pertenencia. Si recibes los códigos autorizados sin más datos, puedes guardarlos en un conjunto y reutilizarlo para cada consulta:

```python
autorizados = {"A2", "B7"}
print("B7" in autorizados)  # True
print("X1" in autorizados)  # False
```

También funciona `in` sobre una lista. Si el código no está, Python tiene que revisar toda la lista. En un conjunto, la búsqueda normalmente no necesita recorrer todos los elementos. Preparar un conjunto a partir de una lista cuesta tiempo y memoria: si solo harás una consulta, puede no compensar.

## Cuando también necesitas el nombre

El diccionario `titulares` asocia cada código con un nombre. `codigo in titulares` comprueba si el código está entre las **claves**, no entre los nombres. Cuando existe, `titulares[codigo]` obtiene el valor asociado. Si consultas así una clave ausente, Python lanza `KeyError`; por eso el `if` va antes de la consulta.

```python
escaneos = ["B7", "X1", "B7", "A2"]
titulares = {"A2": "Luz", "B7": "Sol"}
for codigo in escaneos:
    if codigo in titulares:
        print(titulares[codigo])
```

[Recorrido paso a paso](../walkthroughs/estructuras-algoritmos-elegir-colecciones.json)

La salida es `Sol`, `Sol`, `Luz`, en líneas separadas. `"X1"` no llega a la consulta del nombre. El diccionario conserva el orden en que se insertaron sus claves, pero no es lo que recorre el `for`: aunque `"A2"` se insertó primero en `titulares`, se escaneó al final. Las dos apariciones de `"B7"` consultan la misma clave y se procesan por separado.

Si en lugar de imprimir los nombres quieres devolverlos desde una función, crea una lista vacía con `nombres = []` antes del bucle, sustituye `print(titulares[codigo])` por `nombres.append(titulares[codigo])` dentro del `if` y escribe `return nombres` después del bucle.

> [!TIP]
> Si cada clave del diccionario representa un código autorizado, usa `codigo in titulares`. No necesitas copiar esas claves a un conjunto solo para comprobar la pertenencia.
