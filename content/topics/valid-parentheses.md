# Valid Parentheses

En `([])`, el corchete se abre dentro del paréntesis, así que debe cerrarse primero. En `([)]` hay la misma cantidad de aperturas y cierres de cada tipo, pero el primer cierre intenta cerrar el paréntesis antes que el corchete. Contar no basta: importa el orden. Consulta el [problema original en LeetCode](https://leetcode.com/problems/valid-parentheses/).

## Una pila con una lista

En una pila, lo último que entra es lo primero que sale. Con una lista de Python, `append()` agrega a la derecha, `pila[-1]` consulta esa cima sin cambiar la lista y `pop()` retira la cima y devuelve su valor.

```python
pila = []
pila.append("(")
pila.append("[")
print(pila.pop())  # [
print(pila)        # ['(']
```

Sale `[` porque entró después de `(`. El paréntesis sigue pendiente.

## Solución recomendada: guardar las aperturas pendientes

Supón que `texto` solo contiene los seis delimitadores `()[]{}`. El diccionario `pareja` traduce cada cierre a la apertura que necesita. Si el carácter no es una clave, es una apertura y va a la pila. Si es un cierre, primero comprueba que haya una cima y que coincida. En `not pila or pila[-1] != pareja[caracter]`, Python no evalúa el segundo lado si la pila está vacía; así no intenta leer una cima inexistente.

```python
def delimitadores_validos(texto):
    pareja = {")": "(", "]": "[", "}": "{"}
    pila = []
    for caracter in texto:
        if caracter not in pareja:
            pila.append(caracter)
        else:
            if not pila or pila[-1] != pareja[caracter]:
                return False
            pila.pop()
    return not pila


print(delimitadores_validos("([])"))
```

[Recorrido: qué apertura queda en la cima](../walkthroughs/valid-parentheses.json)

Antes de cada carácter, la pila contiene exactamente las aperturas sin pareja, de la más antigua a la más reciente. Una apertura nueva queda en la cima. Un cierre solo puede emparejarse con esa cima: si coincidiera con una apertura más abajo, cruzaría un par todavía pendiente. Si la cima coincide, retirarla deja en la pila exactamente lo que falta cerrar. Al final, `return not pila` acepta solo si no queda ninguna apertura sin pareja. Por ejemplo, `([)]` se rechaza al leer `)`; `]` falla con la pila vacía y `((` llega al final con aperturas pendientes.

**Tiempo:** `O(n)` en el peor caso, donde `n` es la longitud de `texto`. Un fallo temprano puede ahorrar el resto del recorrido. Una consulta a un diccionario es de coste constante esperado en general; aquí hay solo tres claves de un carácter, así que incluso las colisiones tienen un coste acotado respecto de `n`. Cada `append()` cuesta `O(1)` amortizado: una ampliación de la lista puede costar más, pero el conjunto de operaciones de pila cuesta `O(n)`.

**Espacio auxiliar:** `O(d + 1)`, donde `d` es el máximo número de aperturas pendientes durante la ejecución. En el peor caso es `O(n)`: una cadena de solo aperturas no retira ninguna. El diccionario ocupa espacio constante.

## Dos maneras de adaptar la misma regla

Si mezclas delimitadores con texto, decide qué hacer con otros caracteres antes de aplicar la regla. En la primera práctica, ignóralos: no son aperturas ni cierres. Puedes usar `if caracter not in "()[]{}": continue` para pasar al siguiente carácter. Por ejemplo, en `a[b]` solo `[` y `]` cambian la pila.

Si necesitas señalar dónde falló la lectura, `for indice, caracter in enumerate(texto):` entrega el índice desde cero junto con el carácter. En `([)]`, el primer cierre tiene índice `2`. Para la segunda práctica, devuelve el índice donde la solución anterior devolvería `False` por un cierre inválido. Si al final quedan aperturas pendientes, señala el fin con `len(texto)`, no un carácter de la cadena.

**Consejo:** compara siempre con la cima, no con cualquier apertura que aparezca en la pila.
