# Two Sum

Dos paquetes deben sumar un peso objetivo. Devuelve sus índices, no sus pesos. Dos paquetes de peso `3` sirven para llegar a `6`; un solo paquete no se puede usar dos veces. [Problema original en LeetCode](https://leetcode.com/problems/two-sum/).

```python
pesos = [4, 2, 5]
objetivo = 7
print(objetivo - pesos[1])  # El peso que le falta al 2.
print(pesos[1] + pesos[2])
```

El complemento de `peso` es `objetivo - peso`. `enumerate()` proporciona índice y valor. Guarda un índice por peso en `vistos`, pero **busca el complemento antes de guardar el peso actual**.

```python
def dos_pesos(pesos, objetivo):
    vistos = {}
    for i, peso in enumerate(pesos):
        complemento = objetivo - peso
        if complemento in vistos:
            return [vistos[complemento], i]
        vistos[peso] = i
    return []

print(dos_pesos([3, 3], 6))
```

[Recorrer la solución](../walkthroughs/blind75-arrays-hashing-two-sum.json)

Antes de cada consulta, `vistos` registra un índice anterior por cada peso encontrado. Si hay complemento, los índices son distintos y sus pesos suman el objetivo. Si existe una pareja, al llegar a su segundo índice el primer peso ya está registrado (aunque su índice se haya sustituido por el de otro paquete equivalente). Esta versión acepta más de una pareja y devuelve cualquiera de las válidas, o `[]` si no hay. Con `n` pesos de tamaño acotado y `u` distintos, cuesta O(n) tiempo esperado, O(nu) en el peor caso de colisiones y O(u) espacio auxiliar.

**Alternativa: probar parejas.** No guarda índices anteriores: O(1) espacio auxiliar y O(n²) tiempo en el peor caso; es útil como comprobación para entradas pequeñas.

```python
def dos_pesos_por_pares(pesos, objetivo):
    for i in range(len(pesos)):
        for j in range(i + 1, len(pesos)):
            if pesos[i] + pesos[j] == objetivo:
                return [i, j]
    return []

print(dos_pesos_por_pares([3, 3], 6))
```

Con dos listas, carga el diccionario con índices de la primera antes de recorrer la segunda. Para contar todas las parejas dentro de una lista, cambia el índice guardado por una frecuencia. Cada aparición previa del complemento forma una pareja nueva con el índice actual; por eso hay que sumar esa frecuencia antes de actualizarla.
