# Longest Palindromic Substring

En `"cabbad"`, `"abba"` se lee igual en ambos sentidos. Es una **subcadena**: las letras ocupan posiciones consecutivas, sin saltos. El problema pide devolver una subcadena palindrómica de longitud máxima. Si hay empate, cualquiera sirve.

```python
texto = "cabbad"
parte = texto[1:5]
print(parte == parte[::-1])  # True
```

El corte `texto[1:5]` incluye el índice 1, pero no el 5. El corte `parte[::-1]` recorre `parte` en sentido inverso.

[Problema original en LeetCode](https://leetcode.com/problems/longest-palindromic-substring/).

## Solución recomendada: resolver primero el interior

Para decidir si `"abba"` es palíndromo, compara las dos `"a"` y consulta si `"bb"` ya se marcó como palíndromo. En la tabla, `pal[i][j]` dice si el intervalo con extremos **incluidos** `i` y `j` es palíndromo. Necesitamos dos índices, aunque la entrada sea una sola cadena. Llena la tabla por longitud creciente para tener listo cada interior cuando lo necesites. En Python, la comprensión crea una lista nueva para cada fila; no multipliques una sola fila para construir la tabla, porque las filas compartirían la misma lista.

```python
def palindromo_mas_largo(s):
    n = len(s)
    pal = [[False] * n for _ in range(n)]
    inicio, mejor = 0, 0
    for largo in range(1, n + 1):
        for i in range(n - largo + 1):
            j = i + largo - 1
            pal[i][j] = s[i] == s[j] and (largo <= 2 or pal[i + 1][j - 1])
            if pal[i][j] and largo > mejor:
                inicio, mejor = i, largo
    return s[inicio:inicio + mejor]

print(palindromo_mas_largo("abba"))
```

[Recorrer la tabla para «abba»](../walkthroughs/longest-palindromic-substring.json)

Un carácter siempre es palíndromo. Para dos caracteres solo importa que coincidan. En esos dos casos, `or` evita consultar la tabla del interior. Para una longitud mayor, los extremos deben coincidir y el interior también debe ser palíndromo: son condiciones necesarias y, juntas, suficientes. Como el interior es dos caracteres más corto, su casilla ya es correcta cuando se lee. Así la regla decide correctamente todos los intervalos, desde los más cortos hasta el más largo. La función visita todos y solo actualiza el mejor al encontrar uno estrictamente más largo: si empatan, conserva el que empieza antes.

La tabla y el recorrido de sus intervalos cuestan **O(n²)** en tiempo y **O(n²)** en espacio auxiliar para una cadena de longitud `n`. Guardar el inicio y la longitud evita copiar subcadenas en el bucle; solo se hace el corte final.

Para practicar, separa la regla que **rellena** la tabla de la que **elige** el resultado: exigir longitud par solo cambia la elección. En cambio, si no te interesan intervalos de más de `limite` caracteres, puedes detener el bucle exterior en `min(n, limite)` sin perder ningún interior necesario.
