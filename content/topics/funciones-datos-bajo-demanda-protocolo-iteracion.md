# Iterables, iteradores y protocolo

Un iterable puede producir un iterador. Una lista es un iterable. Al pedir iter(lista), obtienes un iterador con su propia posición.

Cada next(iterador) avanza una vez. Si ya no quedan valores, next() lanza StopIteration, o devuelve el valor por defecto cuando le pasas uno. Un for se encarga de ese final por ti.

```python
numeros = [4, 8]
cursor = iter(numeros)
print(next(cursor))
print(next(cursor))
print(next(cursor, "fin"))
```

[Recorrido paso a paso](../walkthroughs/funciones-datos-bajo-demanda-protocolo-iteracion.json)

> [!TIP]
> Conserva el mismo iterador cuando quieras avanzar. Llamar a iter() nuevamente sobre la lista empieza otro recorrido.
