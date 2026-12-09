# Search in Rotated Sorted Array

En `[40, 50, 60, 70, 10, 20, 30]`, ¿dónde está `30`? Aplicar búsqueda binaria como si toda la lista estuviera ordenada podría descartarlo por ser menor que `70`. En cambio, los índices del `0` al `3` sí forman un tramo ordenado: su rango empieza en `40`, así que `30` no puede estar allí. Usaremos valores distintos y admitiremos listas ya ordenadas. [Problema original en LeetCode](https://leetcode.com/problems/search-in-rotated-sorted-array/).

## Ejemplo

```python
valores = [40, 50, 60, 70, 10, 20, 30]
objetivo = 30
print(valores[0] <= objetivo < valores[3])  # False
```

## Solución recomendada

El intervalo cerrado conserva todos los índices donde aún podría estar el objetivo. Primero comprueba `medio`. Si no coincide, `valores[izquierda] <= valores[medio]` indica que el tramo izquierdo es creciente; de lo contrario, el descenso está a la izquierda y el derecho es creciente. En el tramo ordenado, si el objetivo cae fuera de sus valores extremos, es imposible que esté allí. Si cae dentro, el otro tramo no puede contenerlo: una rotación separa los valores altos y bajos, y en una mitad ordenada no se saltan posiciones del orden original. Incluye el extremo exterior en cada comparación, pero excluye `medio`, ya comprobado. Si se agota el intervalo, devuelve `-1`.

```python
def buscar_rotado(valores, objetivo):
    izquierda, derecha = 0, len(valores) - 1
    while izquierda <= derecha:
        medio = (izquierda + derecha) // 2
        if valores[medio] == objetivo:
            return medio
        if valores[izquierda] <= valores[medio]:
            if valores[izquierda] <= objetivo < valores[medio]:
                derecha = medio - 1
            else:
                izquierda = medio + 1
        elif valores[medio] < objetivo <= valores[derecha]:
            izquierda = medio + 1
        else:
            derecha = medio - 1
    return -1

print(buscar_rotado([40, 50, 60, 70, 10, 20, 30], 30))
```

[Recorrido: índices candidatos](../walkthroughs/search-in-rotated-sorted-array.json)

Para `n` elementos, en cada vuelta quedan como máximo la mitad de los candidatos, redondeando hacia arriba. El tiempo es `O(log n)` en el peor caso; no es un promedio. El espacio auxiliar es `O(1)` en el peor caso: solo se guardan unos pocos índices y no se copia la lista.
