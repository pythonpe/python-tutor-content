# Valid Palindrome

En `A,1 a`, la coma y el espacio no participan en la comparación. Si solo miras letras y dígitos y no distingues mayúsculas, lees `a1a` en ambos sentidos. Trabajaremos con texto ASCII: los dígitos cuentan como caracteres y no se convierten a enteros. [Problema original en LeetCode](https://leetcode.com/problems/valid-palindrome/).

```python
texto = "A,1 a"
print(texto[0].isalnum())
print(texto[1].isalnum())
print(texto[0].lower() == texto[-1].lower())
```

`isalnum()` responde si el carácter es una letra o un dígito en nuestro dominio ASCII. La coma no lo es. `lower()` transforma `A` en `a` y no cambia un dígito. El índice `-1` permite mirar el último carácter; en la solución usamos su índice no negativo para saber cuándo se juntan los extremos.

## Comparar desde afuera

```python
def palindromo(texto):
    izq, der = 0, len(texto) - 1
    while izq < der:
        if not texto[izq].isalnum():
            izq += 1
        elif not texto[der].isalnum():
            der -= 1
        elif texto[izq].lower() != texto[der].lower():
            return False
        else:
            izq += 1
            der -= 1
    return True

print(palindromo("A,1 a"))
```

[Recorrer la solución](../walkthroughs/blind75-two-pointers-valid-palindrome.json)

Empieza con `izq` en el primer carácter y `der` en el último. Cuando un extremo no cuenta, avanza solo ese índice: el otro carácter sigue pendiente. Cuando los dos cuentan, son el siguiente par que debe coincidir. Una diferencia basta para devolver `False` (por ejemplo, con `"A,1 b"`); si coinciden, ambos salen del tramo pendiente. Cuando los índices se encuentran o se cruzan, queda como mucho un carácter útil sin pareja, lo que no impide la simetría. La cadena vacía y un texto compuesto solo por separadores también pasan.

Si `n` es el número de caracteres, el peor caso cuesta **O(n)** tiempo: cada vuelta acorta el tramo pendiente. El espacio auxiliar es **O(1)**; solo se mantienen dos índices y se normaliza un carácter a la vez.

## Alternativa: filtrar e invertir

```python
def palindromo_filtrado(texto):
    limpio = "".join(c.lower() for c in texto if c.isalnum())
    return limpio == limpio[::-1]

print(palindromo_filtrado("A,1 a"))
```

`join()` reúne los caracteres filtrados y `[::-1]` copia la cadena en orden inverso. Esta versión es corta y permite inspeccionar `limpio`, pero procesa todo el texto incluso si el primer par no coincide. Usa **O(n)** tiempo y **O(n)** espacio auxiliar en el peor caso.

Para la primera variante, devuelve el par `(izq, der)` en la rama de desigualdad sin perder los índices originales. Para la segunda, `isalpha()` conserva solo letras y la comparación directa, sin `lower()`, distingue mayúsculas.
