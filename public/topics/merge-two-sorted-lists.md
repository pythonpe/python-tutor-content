# Merge Two Sorted Lists

Dos cadenas ya están ordenadas. Combina sus nodos en una sola cadena sin volver a ordenar todos los valores.

## Elegir entre dos cabezas

```python
a = [2, [6, None]]
b = [4, None]
menor = a if a[0] <= b[0] else b
print(menor[0], menor[1][0])
```

La cabeza elegida guarda `2`, pero por su enlace todavía se llega a `6`. Para poner `4` entre ambos en la salida, conserva antes la referencia a `6`. En esta representación, un nodo es `[valor, siguiente]`; `None` marca el fin.

## Solución recomendada

```python
def mezclar(a, b):
    centinela = [None, None]
    cola = centinela
    while a is not None and b is not None:
        if a[0] <= b[0]:
            siguiente = a[1]
            cola[1] = a
            a = siguiente
        else:
            siguiente = b[1]
            cola[1] = b
            b = siguiente
        cola = cola[1]
    cola[1] = a if a is not None else b
    return centinela[1]

x = [1, [4, None]]
y = [2, [3, None]]
r = mezclar(x, y)
print(r[0], r[1][0], r[1][1][0], r[1][1][1][0])
```

[Recorrido paso a paso](../walkthroughs/merge-two-sorted-lists.json)

Supón dos cadenas ordenadas, sin ciclos y sin nodos compartidos. `centinela` es un nodo auxiliar antes del resultado; `cola` marca su último nodo confirmado. En cada vuelta el mínimo pendiente está en una de las dos cabezas. Enlázalo detrás de `cola`, avanza solo la cabeza elegida y mueve `cola`. Los enlaces que queden detrás de `cola` todavía no son parte del prefijo confirmado. Si una lista se agota, conecta la otra completa: ya está ordenada y no contiene ningún valor menor que el último confirmado. El empate con `<=` favorece a `a`.

Si `m` y `n` son los tamaños de las dos cadenas, el tiempo es `O(m + n)` en el peor caso y el espacio auxiliar es `Θ(1)`: se reutilizan los nodos y solo se añade el centinela. No se recorre el resto al pegarlo; si una cadena empieza vacía, el coste temporal es constante.

En las prácticas, el índice de una lista de Python sustituye la referencia a un nodo. Si tomas `a[i]`, solo avanza `i`. Cuando el resultado pide valores en vez de nodos, usa `append()` en lugar de modificar enlaces.

[Problema original en LeetCode](https://leetcode.com/problems/merge-two-sorted-lists/)
