# Missing Number

XOR (`^`) pone un uno donde sus operandos difieren: `110 ^ 011` da `101`. Si aplicas XOR otra vez con `110`, recuperas `011`. En particular `x ^ x` vale cero y `x ^ 0` conserva `x`. Como el orden y la agrupación no cambian el resultado, puedes cancelar dos copias aunque estén separadas.

```python
print(6 ^ 3)
print(6 ^ 3 ^ 6)
```

[Problema original en LeetCode](https://leetcode.com/problems/missing-number/).

## Cruzar el inventario esperado con el observado

Si tienes `n` valores distintos de `0` a `n`, falta exactamente uno. Recorre los elementos con `enumerate()`, que entrega cada índice y su valor. Los índices recorren `0` a `n - 1`; para incluir el único esperado que no sale de `enumerate()`, inicia `falta` con `n`. En cada vuelta mezcla un índice esperado y un valor observado. Al final, todos los presentes han entrado dos veces, y se anulan; el ausente solo entró una vez. No es un detector general de duplicados: depende de la precondición de un único faltante y ningún repetido.

```python
def numero_faltante(valores):
    falta = len(valores)
    for indice, valor in enumerate(valores):
        falta ^= indice ^ valor
    return falta

print(numero_faltante([3, 0, 1]))
```

[Recorrido: sigue el estado paso a paso](../walkthroughs/missing-number.json)

El acumulador no tiene por qué identificar al faltante antes del final. Con `[3, 0, 1]` pasa de `3` a `0`, luego a `1` y recién al terminar a `2`.

Si `n` es la longitud de la lista y los índices y valores caben en una palabra, el tiempo es Θ(n + 1) y el espacio auxiliar Θ(1). El coste es determinista incluso en el peor caso: no hay búsquedas con hash ni reordenamiento.

## Alternativa

La suma de `0` a `n` menos la observada también deja lo que falta. Es más breve si ya conoces la fórmula; en un lenguaje de enteros fijos el producto puede desbordar aunque el resultado quepa. Python amplía sus enteros; no desborda por usar esta fórmula.

```python
def numero_faltante(valores):
    n = len(valores)
    return n * (n + 1) // 2 - sum(valores)

print(numero_faltante([3, 0, 1]))
```

## Antes de practicar

La cancelación no necesita que los identificadores empiecen en cero: puedes recorrer un rango que empiece en otro valor. También puedes mezclar dos listas no consecutivas; si una contiene exactamente los mismos valores que la otra más uno nuevo, este queda sin pareja.
