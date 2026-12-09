# Number of 1 Bits

Si cada luz de un panel se guarda como un bit, un `1` indica que está encendida. El entero `0b10110` representa tres luces encendidas. El prefijo `0b` permite escribir un entero en binario; no forma parte de sus bits.

Para inspeccionar la luz de la derecha, usa `& 1`: la máscara `1` solo conserva el bit de la posición cero. Luego `>> 1` mueve los demás bits una posición a la derecha y descarta el que acabas de leer. Aquí la máscara lee `0` y el desplazamiento deja `1011`.

```python
panel = 0b10110
print(panel & 1)
print(f"{panel >> 1:b}")
```

[Problema original en LeetCode](https://leetcode.com/problems/number-of-1-bits/).

## Quitar un `1` por vuelta

El ejemplo básico lee una posición a la vez, incluso cuando contiene un cero. En un entero positivo `n`, restar `1` apaga el `1` más a la derecha y enciende los ceros que tenía debajo. Por ejemplo, `10110` pasa a `10101`: el prefijo `101` no se mueve. El AND `n & (n - 1)` conserva solo los bits encendidos en ambos números. Así conserva el prefijo, apaga ese `1` y deja en cero las posiciones inferiores.

Cada vuelta borra exactamente un `1`, por lo que `total` cuenta cuántos se han borrado. Cuando `n` llega a cero no queda ninguno por contar. Si la entrada ya es cero, no hay vueltas y el resultado es cero. La función recibe un entero no negativo; no apliques ese bucle directamente a negativos de Python, cuyas operaciones bit a bit se comportan como si hubiera unos de signo sin límite a la izquierda.

```python
def contar_unos(n):
    total = 0
    while n:
        n = n & (n - 1)
        total += 1
    return total

print(contar_unos(0b10110))
```

[Recorrido: quita un `1` cada vez](../walkthroughs/number-of-1-bits.json)

Para `10110`, quedan sucesivamente `10100`, `10000` y `00000`. El contador pasa de cero a tres y solo `print()` muestra el valor devuelto.

La función ejecuta exactamente `k` vueltas, donde `k` es el número de unos. Si los valores caben en una palabra, tarda Θ(k + 1) y usa Θ(1) espacio auxiliar. Para `w` posiciones, el peor caso tiene `k = w`; no es una estimación probabilística. Con enteros Python arbitrariamente grandes, cada operación puede recorrer o producir un entero de hasta `w` bits, así que O((k + 1) · w) tiempo y O(w + 1) bits auxiliares son cotas superiores.

## Alternativa: `int.bit_count()`

En Python, `bit_count()` devuelve directamente el número de unos del valor absoluto. Para enteros no negativos da el mismo resultado con menos código; no muestra qué posiciones se apagan y no interpreta un negativo como una palabra de ancho fijo.

```python
def contar_unos(n):
    return n.bit_count()

print(contar_unos(0b10110))
```

## Máscaras para elegir qué contar

`a & b` deja unos solo en las posiciones encendidas en los dos paneles. Por ejemplo, `0b1101 & 0b1011` deja `0b1001`: hay dos luces compartidas. Para limitar el conteo a las `ancho` posiciones de la derecha, usa `(1 << ancho) - 1`: `1 << 3` es `1000` y al restar uno obtienes `0111`. Con ancho cero la máscara es cero. Puedes dar cualquiera de estas máscaras a `contar_unos()`.
