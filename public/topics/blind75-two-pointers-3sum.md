# 3Sum

Busca grupos de tres valores cuya suma sea cero. Cada valor sale de una posición distinta, pero dos posiciones pueden contener el mismo número. La respuesta enumera ternas por valores: si varias elecciones de índices dan la misma terna, solo se anota una vez. [Problema original en LeetCode](https://leetcode.com/problems/3sum/).

```python
numeros = [2, -1, 0, -2, 1, -1]
a = sorted(numeros)
print(a)
print(a[0] + a[1] + a[-1])
print(a[0] + a[2] + a[-1])
```

`sorted()` devuelve una lista ordenada sin cambiar `numeros`. Con `-2` fijo, sumar `-1` y `2` da `-1`. Si avanzas al siguiente `-1`, la suma aún no cambia: avanzar a la derecha **no disminuye** un valor, pero puede dejarlo igual.

## Fijar el primer valor

```python
def ternas_cero(numeros):
    a = sorted(numeros)
    resultado = []
    for i in range(len(a) - 2):
        if i > 0 and a[i] == a[i - 1]:
            continue
        izq, der = i + 1, len(a) - 1
        while izq < der:
            suma = a[i] + a[izq] + a[der]
            if suma < 0:
                izq += 1
            elif suma > 0:
                der -= 1
            else:
                resultado.append([a[i], a[izq], a[der]])
                izq += 1
                der -= 1
                while izq < der and a[izq] == a[izq - 1]:
                    izq += 1
                while izq < der and a[der] == a[der + 1]:
                    der -= 1
    return resultado

print(ternas_cero([2, -1, 0, -2, 1, -1]))
```

[Recorrer la solución](../walkthroughs/blind75-two-pointers-3sum.json)

Para cada `i`, la búsqueda empieza en `i + 1` y en el último índice. Así siempre se cumple `i < izq < der`. Si la suma es negativa, `a[der]` ya es el mayor compañero disponible de `a[izq]`: cualquier compañero más a la izquierda daría una suma igual o menor. Descarta `izq`. Si la suma es positiva, `a[izq]` ya es el menor compañero disponible de `a[der]`: cualquier compañero más a la derecha daría una suma igual o mayor. Descarta `der`.

Cuando la suma vale cero, registra la terna y mueve ambos índices. Para ese `i`, mantener uno de los dos valores obliga a que el otro también conserve su valor si la suma debe seguir siendo cero. Los dos bucles internos saltan justo esas repeticiones. Saltar un valor fijo repetido tampoco pierde ternas: la primera aparición de ese valor tenía a su derecha todas las posiciones que tendría la siguiente, y además podía usar esa segunda aparición. Por eso puede aparecer `[-1, -1, 2]` aunque no iniciemos una segunda búsqueda con `-1`.

Para `n` enteros, la copia ordenada cuesta **O(n log n)** tiempo de peor caso. Hay hasta `n` búsquedas y cada una mueve sus extremos en total **O(n)** veces: **O(n²)** tiempo de peor caso para todo el algoritmo. La copia y la ordenación de Python requieren **O(n)** espacio auxiliar; aparte, las `k` ternas devueltas ocupan **O(k)**. Estos costes cuentan suma y comparación como operaciones de coste constante (enteros de tamaño acotado).

## Alternativa: enumerar todas las ternas

```python
from itertools import combinations

def ternas_por_fuerza_bruta(numeros):
    a = sorted(numeros)
    unicas = set()
    for x, y, z in combinations(a, 3):
        if x + y + z == 0:
            unicas.add((x, y, z))
    return [list(terna) for terna in sorted(unicas)]

print(ternas_por_fuerza_bruta([2, -1, 0, -2, 1, -1]))
```

`combinations()` elige posiciones distintas aunque sus valores sean iguales; las tuplas en el conjunto eliminan ternas repetidas. Es una buena referencia para entradas pequeñas, pero no descarta candidatos antes de probarlos. Para `n` valores y `k` ternas únicas, usa **O(n³ + k log(k + 1))** tiempo esperado (inserción esperada constante en el conjunto), y **O(n + k)** espacio auxiliar sin contar el resultado. Con colisiones patológicas, una inserción puede costar **O(k + 1)** y el término cúbico puede crecer hasta **O(n³(k + 1))** como cota superior.

Si el objetivo deja de ser cero, compara `suma` con el nuevo objetivo: el razonamiento sobre aumentar o disminuir no cambia. Si la entrada ya viene ordenada y solo interesa saber si existe una terna, no necesitas copiarla ni guardar ternas: una coincidencia basta para responder.
