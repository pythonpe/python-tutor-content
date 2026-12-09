# Minimum Window Substring

[Enunciado oficial en LeetCode](https://leetcode.com/problems/minimum-window-substring/)

Cubrir un objetivo no exige respetar su orden, pero sí sus cantidades. Una sola `A` no cubre un objetivo con dos.

```python
tramo = "BA"
objetivo = "AA"
print(tramo.count("A") >= objetivo.count("A"))  # False
```

## Cubre primero; reduce después

```python
from collections import Counter

def tramo_minimo(texto, objetivo):
    if not objetivo:
        return ""

    necesarios = Counter(objetivo)
    faltan = len(objetivo)
    inicio = 0
    mejor_inicio = 0
    mejor_largo = len(texto) + 1

    for fin, caracter in enumerate(texto):
        if necesarios[caracter] > 0:
            faltan -= 1
        necesarios[caracter] -= 1

        while faltan == 0:
            largo = fin - inicio + 1
            if largo < mejor_largo:
                mejor_inicio, mejor_largo = inicio, largo
            sale = texto[inicio]
            necesarios[sale] += 1
            if necesarios[sale] > 0:
                faltan += 1
            inicio += 1

    if mejor_largo == len(texto) + 1:
        return ""
    return texto[mejor_inicio:mejor_inicio + mejor_largo]

print(tramo_minimo("XABAA", "AA"))  # AA
```

[Recorrido: observa el estado y el mejor resultado](../walkthroughs/minimum-window-substring.json)

Subrayado: ventana actual.

`necesarios` conserva un saldo por letra: un valor positivo significa que aún falta esa cantidad; uno negativo indica sobrantes. `faltan` suma solo los faltantes. Al entrar una letra, descuéntala de `faltan` únicamente si su saldo previo era positivo. Al retirarla, incrementa `faltan` solo si su saldo resultante es positivo.

Mientras `faltan` sea cero, guarda la ventana si mejora la longitud y luego intenta quitar su primer carácter. Una vez que retirar un carácter rompe la cobertura, retirar más no puede recuperarla: hace falta ampliar la ventana. Tampoco hace falta volver a un inicio ya retirado mientras cubría el objetivo, porque con un final posterior daría una ventana más larga que la ya examinada. En empate el código conserva la primera ventana; si no hubo cobertura, devuelve `""`.

Con `n = len(texto)`, `m = len(objetivo)` y `d` caracteres distintos entre ambas cadenas, el tiempo esperado es `O(n + m)` con hashing: cada carácter de `texto` entra una vez y sale a lo sumo una vez. Con colisiones, la cota de peor caso es `O((n + m) · d)` para `d > 0`. El espacio auxiliar es `O(d)` sin contar la cadena devuelta; el corte final copia hasta `n` caracteres.
