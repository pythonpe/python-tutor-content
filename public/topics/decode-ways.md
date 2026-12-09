# Decode Ways

Con los códigos del 1 al 26 para las letras de `A` a `Z`, `"12"` puede separarse como `"1"`, `"2"` o leerse de una vez como `"12"`. El problema pide contar las decodificaciones de una cadena de dígitos. `"0"` no tiene letra y `"06"` no se acepta como otra manera de escribir `"6"`.

```python
separaciones = [(1, 2), (12,)]
for bloques in separaciones:
    print("".join(chr(64 + numero) for numero in bloques))
```

`chr(65)` produce `"A"` y `chr(66)` produce `"B"`; `join()` reúne las letras. El ejemplo imprime `AB` y `L`, en líneas distintas. Para contar no hace falta construir ninguna de esas palabras.

[Problema original en LeetCode](https://leetcode.com/problems/decode-ways/).

## Solución recomendada: contar por prefijo

`formas[i]` cuenta las decodificaciones de los primeros `i` caracteres. El prefijo vacío tiene una forma, no elegir bloques; eso permite que el primer bloque válido arranque un conteo. Para decidir cómo termina `s[:i]`, mira su último carácter, `s[i - 1]`, y, si existen, sus dos últimos caracteres, `s[i - 2:i]`.

```python
def contar_decodificaciones(s):
    n = len(s)
    formas = [1] + [0] * n
    for i in range(1, n + 1):
        if s[i - 1] != "0":
            formas[i] += formas[i - 1]
        if i >= 2 and "10" <= s[i - 2:i] <= "26":
            formas[i] += formas[i - 2]
    return formas[n]

print(contar_decodificaciones("106"))
```

[Recorrer los prefijos de «106»](../walkthroughs/decode-ways.json)

Las cadenas de exactamente dos dígitos se ordenan como sus valores numéricos: Python compara primero el dígito de la izquierda. Así, la comparación acepta `"10"` y `"26"`, pero no `"06"` ni `"27"`.

Si el último bloque tiene un dígito válido, puedes añadirlo a cada decodificación de `s[:i - 1]`. Si tiene dos dígitos válidos, puedes añadirlo a cada decodificación de `s[:i - 2]`. Quitar el último bloque deshace cada operación; ninguna decodificación cae en ambos grupos porque su último bloque tiene un solo tamaño. Por eso se suman ambos aportes, sin contar dos veces. Los prefijos se visitan de menor a mayor, de modo que los conteos que se consultan ya están calculados.

Con sumas de coste fijo, el tiempo es **O(n)** y el espacio auxiliar es **O(n)** enteros. Como cada prefijo solo consulta los dos anteriores, podrías guardar esos dos conteos en lugar de toda la tabla. Para entradas arbitrariamente largas, los conteos pueden crecer y las sumas de enteros de Python dejan de tener coste fijo.

Puedes cambiar los límites de los bloques válidos sin cambiar el orden de la tabla. También puedes distinguir dos conteos por prefijo: los caminos que aún no usaron un bloque de dos dígitos y los que ya usaron exactamente uno. Un bloque de un dígito conserva el grupo. Uno de dos dígitos solo puede llevarte del primer grupo al segundo: desde el segundo ya sería el segundo bloque de ese tamaño.
