# Merge K Sorted Lists

Combina varias cadenas ordenadas conservando un candidato por cadena. Cada nodo contiene `[valor, siguiente]`; `None` indica el final.

## Desempatar cabezas con el índice de su cadena

```python
from heapq import heappop

cola = [(1, 0), (1, 1), (4, 2)]
print(heappop(cola), heappop(cola))
```

La cola de prioridad, o montículo, devuelve primero el menor candidato. Python compara las tuplas por valor y, si empatan, por el segundo campo. El índice distingue de qué lista proviene cada cabeza. En la solución también guardamos el nodo para seguir su enlace.

## Solución recomendada

```python
from heapq import heappop, heappush

def mezclar_varias(cadenas):
    pendientes = []
    for i, cabeza in enumerate(cadenas):
        if cabeza is not None:
            heappush(pendientes, (cabeza[0], i, cabeza))
    centinela = cola = [None, None]
    while pendientes:
        _, i, nodo = heappop(pendientes)
        siguiente = nodo[1]
        cola[1] = nodo
        cola = nodo
        if siguiente is not None:
            heappush(pendientes, (siguiente[0], i, siguiente))
    cola[1] = None
    return centinela[1]

actual = mezclar_varias([[1, [4, None]], [1, [5, None]], [3, None]])
valores = []
while actual is not None:
    valores.append(actual[0])
    actual = actual[1]
print(valores)
```

[Recorrido paso a paso](../walkthroughs/merge-k-sorted-lists.json)

Para cada cadena ordenada y no vacía, coloca en el montículo una entrada `(valor, i, nodo)`. El mínimo de todos los nodos pendientes está entre esas cabezas. Extrae el mínimo, añade su nodo al resultado y repón solo con su sucesor. El índice `i` deshace empates entre cadenas antes de que Python intente comparar nodos: dentro de una cadena no hay dos candidatos simultáneos. `cola` es el último nodo confirmado; su enlace original se sobrescribe cuando añades el siguiente. Elimina ese enlace al acabar. El resultado reutiliza los nodos: las cadenas originales deben ser disjuntas y sin ciclos.

Si `k` es la cantidad de cadenas, `h` la cantidad de cadenas no vacías y `N` el total de nodos, el peor caso tarda `O(k + N log(h + 1))`. El recorrido inicial examina las `k` entradas, incluso si están vacías. Cada alta o extracción cuesta a lo sumo `O(log(h + 1))` y hay una de cada por nodo. El espacio auxiliar es `O(h + 1)` en el peor caso, incluido el centinela; no se crean nodos de salida.

En las prácticas las cadenas son listas de Python: el sucesor del candidato en la posición `j` está en `j + 1` si ese índice cabe. Empieza con la posición cero de cada lista no vacía y guarda también la lista de procedencia para avanzar solo esa. Los validadores miran el resultado, no exigen un montículo.

[Problema original en LeetCode](https://leetcode.com/problems/merge-k-sorted-lists/)
