# Palindromic Substrings

En `"aaa"`, las dos apariciones de `"aa"` cuentan por separado: una empieza en el índice 0 y la otra en el 1. El problema pide contar intervalos palindrómicos no vacíos, no textos distintos. Con los tres caracteres sueltos, las dos parejas y la cadena completa, el total es seis.

```python
s = "aaa"
parejas = [s[0:2], s[1:3]]
print(len(parejas))  # 2
```

[Problema original en LeetCode](https://leetcode.com/problems/palindromic-substrings/).

## Solución recomendada: expandir desde cada centro

Podrías llenar la tabla de intervalos de *Longest Palindromic Substring* y contar sus casillas verdaderas. Aquí no necesitamos consultarlas más tarde. En vez de guardarlas, recorremos los intervalos desde dentro hacia fuera: si el interior que ya recorrimos es palíndromo, basta con comparar los dos caracteres que añadimos. Así usamos espacio constante.

Una subcadena impar tiene el centro en un carácter: empieza con `izq == der`. Una par tiene el centro en un hueco: empieza con `der == izq + 1`. Después de contar un intervalo, resta uno a `izq` y suma uno a `der`. Comprueba primero los límites: en Python, un índice negativo puede leer desde el final, en lugar de detener la expansión.

```python
def contar_palindromos(s):
    n = len(s)
    total = 0
    for centro in range(n):
        for izq, der in ((centro, centro), (centro, centro + 1)):
            while izq >= 0 and der < n and s[izq] == s[der]:
                total += 1
                izq -= 1
                der += 1
    return total

print(contar_palindromos("aaa"))
```

[Recorrer las expansiones en «aaa»](../walkthroughs/palindromic-substrings.json)

Al empezar, el interior es vacío; después de cada expansión válida, el intervalo anterior es el interior palindrómico del nuevo. Si los extremos discrepan, ningún intervalo mayor con el mismo centro puede ser palíndromo: conservaría esa pareja desigual. Si se rebasa un borde, ya no hay intervalo. Como cada intervalo tiene un solo centro y un solo tamaño, todo palíndromo se alcanza y ninguno se cuenta dos veces.

Hay **O(n)** centros y cada uno puede expandirse **O(n)** veces, por ejemplo si todas las letras coinciden. El peor caso es **O(n²)** en tiempo y **O(1)** en espacio auxiliar.

Para separar los conteos por longitud, usa `der - izq + 1` como índice en una lista de `n + 1` contadores. Para contar textos distintos en vez de intervalos, añade `s[izq:der + 1]` a un conjunto: si el mismo texto aparece otra vez, el conjunto no crece. Ese corte copia caracteres, así que esta variante ya no tiene el coste del conteo básico.
