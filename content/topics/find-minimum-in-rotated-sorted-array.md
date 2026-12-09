# Find Minimum in Rotated Sorted Array

La lista `[40, 50, 60, 70, 10, 20, 30]` podría leerse de menor a mayor si empezaras en `10` y volvieras al principio al llegar al final. En el orden actual hay un descenso de `70` a `10`: ahí empieza el tramo de los valores menores. Trabajaremos con listas no vacías de valores distintos, permitiendo que la lista ya esté ordenada. Compara el valor de un índice medio con el último: `70 > 30` delata un descenso entre los dos índices. [Problema original en LeetCode](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/).

## Ejemplo

```python
valores = [40, 50, 60, 70, 10, 20, 30]
print(valores[3] > valores[-1])  # True
```

## Solución recomendada

Mantén un intervalo cerrado: tanto `izquierda` como `derecha` son candidatos. Si `valores[medio] > valores[derecha]`, el descenso está entre esos dos índices: el mínimo está después de `medio`. En caso contrario, el tramo de `medio` a `derecha` es creciente, así que ningún índice posterior a `medio` en ese tramo puede ser el mínimo. Conserva `medio` con `derecha = medio`: podría ser justo el índice que buscas. Esto preserva el mínimo en el intervalo hasta que queda una sola posición.

```python
def minimo_rotado(valores):
    izquierda, derecha = 0, len(valores) - 1
    while izquierda < derecha:
        medio = (izquierda + derecha) // 2
        if valores[medio] > valores[derecha]:
            izquierda = medio + 1
        else:
            derecha = medio
    return valores[izquierda]

print(minimo_rotado([40, 50, 60, 70, 10, 20, 30]))
```

[Recorrido: índices candidatos](../walkthroughs/find-minimum-in-rotated-sorted-array.json)

Para `n` elementos, en cada vuelta quedan como máximo la mitad de los candidatos, redondeando hacia arriba. El tiempo es `O(log n)` en el peor caso; no es un promedio. El espacio auxiliar es `O(1)` en el peor caso: solo se guardan unos pocos índices y no se copia la lista.
