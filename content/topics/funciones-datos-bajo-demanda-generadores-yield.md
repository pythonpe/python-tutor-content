# Generadores y procesamiento incremental

Cuando una función usa yield, llamarla crea un generador. El cuerpo avanza hasta el próximo yield solo cuando alguien pide un elemento.

Después de entregar cada valor, la función queda pausada con sus variables. Esto te permite trabajar con muchos datos sin construir primero una lista completa.

```python
def pares(numeros):
    for numero in numeros:
        if numero % 2 == 0:
            yield numero

cursor = pares([1, 2, 4])
print(next(cursor))
print(next(cursor))
```

[Recorrido paso a paso](../walkthroughs/funciones-datos-bajo-demanda-generadores-yield.json)

> [!TIP]
> Si solo necesitas procesar algunos resultados, conserva el generador y consúmelo de a poco.
