# Valid Anagram

Dos bolsas de fichas forman un anagrama si podemos reordenar una para obtener la otra, sin añadir ni quitar letras. `aab` y `aba` coinciden; `aab` y `abb` no. Importan las cantidades, no solo las letras presentes. [Problema original en LeetCode](https://leetcode.com/problems/valid-anagram/).

```python
from collections import Counter
print(Counter('aab') == Counter('aba'))
print(Counter('aab') == Counter('abb'))
```

`Counter` es un diccionario de frecuencias: cuenta cada aparición, y devuelve cero para las claves ausentes. Para ver qué diferencia a dos textos, empieza con el inventario de `a` y consume una ficha por letra de `b`. Compara las longitudes antes de consumir.

```python
from collections import Counter

def son_anagramas(a, b):
    if len(a) != len(b):
        return False
    saldo = Counter(a)
    for letra in b:
        if saldo[letra] == 0:
            return False
        saldo[letra] -= 1
    return True

print(son_anagramas('aab', 'aba'))
```

[Recorrer la solución](../walkthroughs/blind75-arrays-hashing-valid-anagram.json)

El saldo es el inventario inicial menos las letras del prefijo de `b` ya recorrido. Si una letra no tiene saldo, no hay forma de hacer el intercambio. Si se consumen todas las letras de `b`, las longitudes iguales garantizan que no quedan fichas. Con `abb`, tras consumir `a` y `b` juntas, la segunda `b` falla aunque quede una `a`. Esto compara caracteres exactos de `str`, sin cambiar mayúsculas ni normalizar Unicode. Con `n` caracteres en cada texto de igual longitud y `u` letras distintas de `a`, el tiempo es O(n) esperado y O(nu) en el peor modelo de colisiones de hash; el espacio auxiliar es O(u). Con longitudes distintas, retorna en O(1).

**Alternativa: ordenar.** Una secuencia ordenada es una firma de las letras y sus repeticiones. No usa hashing; cuesta O(n log n) tiempo en el peor caso y O(n) espacio auxiliar para textos de igual longitud.

```python
def anagrama_ordenado(a, b):
    return len(a) == len(b) and sorted(a) == sorted(b)

print(anagrama_ordenado('aab', 'aba'))
```

Para ignorar solo espacios ASCII antes de contar, `texto.replace(" ", "")` quita esas apariciones, no tabuladores. Para reponer un inventario no hace falta rechazar el primer faltante: compara por cada letra objetivo las cantidades disponibles y requeridas, y conserva solo las diferencias positivas.
