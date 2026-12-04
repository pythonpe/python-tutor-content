# Igualdad, hash y claves

Un registro guarda el estado del aula 3 bajo la clave `("aula", 3)`. Si construyes otra tupla con esos mismos componentes, puedes usarla para actualizar el estado sin crear otra entrada.

Para usar un objeto como clave, Python necesita poder obtener de él un entero con `hash()`. Ese entero es el **hash**. Un objeto es hasheable si su hash no cambia durante su vida y respeta esta regla: si dos objetos hasheables son iguales, sus hashes coinciden. El revés no vale: dos objetos distintos en valor también pueden tener el mismo hash. Por eso coincidir en el hash no basta para identificar una entrada.

Los textos y los enteros son hasheables. Una tupla lo es si todos sus componentes también lo son. En el ejemplo, cada llamada a `tuple()` construye una tupla nueva a partir de una lista. La lista es la entrada de `tuple()`: los componentes de la tupla resultante son `"aula"` y `3`, no la lista.

```python
primera = tuple(["aula", 3])
segunda = tuple(["aula", 3])
notas = {primera: "revisada"}
notas[segunda] = "lista"
print(primera == segunda, primera is segunda)
print(len(notas), notas[primera])
```

[Recorrido paso a paso](../walkthroughs/comportamiento-python-igualdad-hash-claves.json)

La primera línea de salida es `True False`: `==` compara los componentes de las tuplas; `is` pregunta si son el mismo objeto. Como las tuplas son hasheables e iguales, `notas[segunda] = "lista"` actualiza el valor que antes era `"revisada"`. La segunda línea, `1 lista`, confirma que sigue habiendo una sola entrada y que puedes leer el valor nuevo con `primera`.

## Una tupla con una lista dentro

En `("aula", [3])`, la lista sí es un componente de la tupla. La tupla no permite reemplazar ese componente, pero la lista sigue siendo mutable. Aunque dos tuplas con listas iguales se pueden comparar con `==`, no sirven como claves: las listas no son hasheables y, por tanto, tampoco lo son esas tuplas.

```python
primera = ("aula", [3])
segunda = ("aula", [3])
print(primera == segunda, primera is segunda)

notas = {}
try:
    notas[primera] = "revisada"
except TypeError:
    print("Esa tupla contiene una lista")
```

Vuelve a salir `True False`. Esta vez, al intentar guardar la primera tupla como clave, Python produce `TypeError`. El bloque `except TypeError` muestra el mensaje en lugar de dejar que el error termine el programa.
