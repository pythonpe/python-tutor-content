# Reverse Linked List

En una lista enlazada, cada nodo conserva el valor y una referencia al siguiente nodo. Al invertirla, guarda el siguiente nodo antes de cambiar el enlace: si no, perderías el acceso al resto. Aquí cada nodo se representa como una lista mutable `[valor, siguiente]` y el final apunta a `None`.

## Ejemplo: conservar el acceso al resto

```python
segundo = [20, None]
primero = [10, segundo]
pendiente = primero[1]
primero[1] = None
print(pendiente[0])
```

La salida es `20`: `primero` ya no enlaza con `segundo`, pero `pendiente` aún guarda esa referencia.

## Solución recomendada: invertir los enlaces en el sitio

```python
def invertir(cabeza):
    anterior = None
    actual = cabeza
    while actual is not None:
        siguiente = actual[1]
        actual[1] = anterior
        anterior = actual
        actual = siguiente
    return anterior

n3 = [30, None]
n2 = [20, n3]
n1 = [10, n2]
nueva_cabeza = invertir(n1)
print(nueva_cabeza[0], nueva_cabeza[1][0], nueva_cabeza[1][1][0])
```

[Recorrido: invertir tres enlaces](../walkthroughs/reverse-linked-list.json)

`anterior` encabeza el tramo ya invertido y `actual` encabeza el tramo pendiente. Al principio el tramo invertido está vacío. Cada vuelta guarda el enlace original en `siguiente`, añade el nodo actual a la cabeza del tramo invertido y avanza al siguiente nodo original. Así se conserva el acceso a todos los nodos. Cuando `actual` es `None`, no queda tramo pendiente y `anterior` es la nueva cabeza. Si la entrada estaba vacía, ambas referencias empiezan y terminan en `None`.

Para `n` nodos, el tiempo es `Θ(n)` para toda lista no vacía (también en el peor caso): se visita cada nodo una vez. El espacio auxiliar es `Θ(1)` en el peor caso porque solo se guardan referencias, sin crear nodos. La función presupone una cadena sin ciclos.

[Reverse Linked List en LeetCode](https://leetcode.com/problems/reverse-linked-list/)
