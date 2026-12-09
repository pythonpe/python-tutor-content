# Reorder List

Para leer primero un extremo, luego el otro y seguir hacia dentro, cambia los enlaces. No cambies los valores de los nodos.

## Encontrar dónde cortar

```python
cabeza = [1, [2, [3, None]]]
lento = rapido = cabeza
while rapido[1] is not None and rapido[1][1] is not None:
    lento = lento[1]
    rapido = rapido[1][1]
print(lento[0], rapido[0])
```

Una vuelta pone a `lento` en `2` y a `rapido` en `3`. Ya no caben dos saltos; el corte irá después de `2`. Cada nodo es `[valor, siguiente]`. Para una cantidad par, esta condición deja a `lento` en el último nodo de la primera mitad.

## Solución recomendada

```python
def reordenar(cabeza):
    if cabeza is None or cabeza[1] is None:
        return cabeza
    lento = rapido = cabeza
    while rapido[1] is not None and rapido[1][1] is not None:
        lento = lento[1]
        rapido = rapido[1][1]
    segunda = lento[1]
    lento[1] = None
    anterior = None
    while segunda is not None:
        siguiente = segunda[1]
        segunda[1] = anterior
        anterior = segunda
        segunda = siguiente
    izquierda, derecha = cabeza, anterior
    while derecha is not None:
        prox_izq, prox_der = izquierda[1], derecha[1]
        izquierda[1] = derecha
        derecha[1] = prox_izq
        izquierda, derecha = prox_izq, prox_der
    return cabeza

n5 = [5, None]
n4 = [4, n5]
n3 = [3, n4]
n2 = [2, n3]
n1 = [1, n2]
r = reordenar(n1)
print(r[0], r[1][0], r[1][1][0], r[1][1][1][0], r[1][1][1][1][0])
```

[Recorrido paso a paso](../walkthroughs/reorder-list.json)

La cadena no debe tener ciclos. Busca primero el último nodo de la primera mitad y corta su enlace. En una lista impar el centro queda en la izquierda; así nunca faltará un nodo izquierdo mientras quede uno derecho. Invierte la segunda mitad como en Reverse Linked List: salva el sucesor antes de cambiar el enlace. Luego guarda ambos sucesores antes de enlazar un nodo izquierdo con uno derecho y este con el siguiente izquierdo. Cada vuelta deja confirmado otro par en el orden deseado. Cortar antes de mezclar evita conservar un camino de regreso al nodo que acabas de insertar. La función modifica los nodos y devuelve la cabeza para que puedas leerla.

Para `n` nodos, el tiempo es `Θ(n)` en el peor caso y el espacio auxiliar `Θ(1)` incluso en el peor caso; las tres fases solo conservan una cantidad fija de referencias.

En la práctica del centro se pide el centro **derecho** si la longitud es par, no el punto de corte anterior. Para trasladar la idea a índices, sobre `[1, 2, 3, 4]` parte de lento `0` y rápido `1`; al moverlos uno y dos, respectivamente, llegan a `(1, 3)` y luego a `(2, 5)`. El lento termina en `2`. Para intercalar extremos de un arreglo no tienes que invertir enlaces: los índices pueden avanzar desde ambos extremos.

[Problema original en LeetCode](https://leetcode.com/problems/reorder-list/)
