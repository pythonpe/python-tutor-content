# Remove Nth Node From End of List

Quita un nodo por su distancia a la cola sin recorrer la cadena hacia atrás. Dos referencias separadas te permiten encontrar el enlace que debes cambiar.

## Saltar un nodo sin buscar su valor

```python
primero = [8, [8, [9, None]]]
primero[1] = primero[1][1]
print(primero[0], primero[1][0])
```

Se ven `8 9`: `primero[1][1]` era el sucesor del segundo `8`. Python lo lee antes de escribir sobre `primero[1]`. Los nodos son `[valor, siguiente]`; la posición, no el valor, decide cuál sale.

## Solución recomendada

```python
def quitar_desde_final(cabeza, n):
    centinela = [None, cabeza]
    delante = atras = centinela
    for _ in range(n):
        delante = delante[1]
    while delante[1] is not None:
        delante = delante[1]
        atras = atras[1]
    atras[1] = atras[1][1]
    return centinela[1]

a = [1, [2, [3, [4, None]]]]
r = quitar_desde_final(a, 2)
print(r[0], r[1][0], r[1][1][0])
```

[Recorrido paso a paso](../walkthroughs/remove-nth-node-from-end-of-list.json)

Sea `n` la posición desde el final (`1` señala la cola). Añade un centinela para que incluso la cabeza tenga un predecesor. Desplaza `delante` exactamente `n` enlaces y luego mueve ambas referencias un enlace por vuelta. La separación se conserva. Cuando `delante` está en la cola, el sucesor de `atras` tiene exactamente `n - 1` nodos detrás: ese es el que se retira. Reemplaza el enlace a ese nodo por el enlace a su sucesor. Devuelve `centinela[1]`, que cambia si se eliminó la cabeza. Se presupone una lista sin ciclos y una posición válida.

Para una lista de longitud `L`, el tiempo es `Θ(L)` incluso en el peor caso: `delante` recorre `L` enlaces desde el centinela a la cola, sea cual sea `n`. El espacio auxiliar es `Θ(1)` en el peor caso.

Si la entrada es un arreglo en vez de una cadena, usa su longitud. Con cuatro elementos, el segundo desde el final está en el índice `4 - 2 = 2`. Para devolver un arreglo nuevo sin esa posición, recorre con `enumerate()` y añade solo los valores de otros índices.

[Problema original en LeetCode](https://leetcode.com/problems/remove-nth-node-from-end-of-list/)
