# Sum of Two Integers

Al sumar `011` y `001`, XOR escribe `010` sin tener en cuenta los acarreos. Donde ambas entradas tienen un uno nace un acarreo: AND encuentra `001` y `<< 1` lo lleva a su posición de destino (`010`). Aún hay un solapamiento entre esos dos `010`; hay que repetir el proceso.

```python
a, b = 0b011, 0b001
print(f"{a ^ b:03b}", f"{(a & b) << 1:03b}")
```

[Problema original en LeetCode](https://leetcode.com/problems/sum-of-two-integers/).

## Combinar sin acarreo y propagar lo que queda

En cada posición, dos unos aportan cero en esa posición y uno en la siguiente. Por eso, la suma de los operandos equivale a la suma de `a ^ b` y `(a & b) << 1`. Actualiza ambos simultáneamente para usar los valores viejos en los dos cálculos. Para trabajar con negativos, fija el ancho: Python extiende el signo como si tuviera bits sin límite. Con la máscara `(1 << ancho) - 1`, conviertes los operandos a palabras y descartas lo que sale del ancho en cada vuelta. Así conservas la suma módulo `2 ** ancho`. El acarreo, si no se hace cero antes, se desplaza al menos una posición hacia la izquierda en cada vuelta y termina por salir. Al final, si está activo el bit de signo, `~(a ^ mascara)` invierte los bits bajos y complementa el resultado de Python: equivale a interpretar la palabra como `a - 2 ** ancho`. La función recibe enteros y `ancho >= 1`. Devuelve la suma con signo dentro de ese ancho, con vuelta modular si hay desbordamiento. Para el problema original usa 32 bits, donde las entradas y su suma caben.

```python
def sumar_bits(a, b, ancho=32):
    mascara = (1 << ancho) - 1
    signo = 1 << (ancho - 1)
    a, b = a & mascara, b & mascara
    while b:
        a, b = (a ^ b) & mascara, ((a & b) << 1) & mascara
    return a if not (a & signo) else ~(a ^ mascara)

print(sumar_bits(-3, 1, 4))
```

[Recorrido: sigue el estado paso a paso](../walkthroughs/sum-of-two-integers.json)

Con `-3` y `1` en cuatro bits, las parejas de suma parcial y acarreo son `(1101, 0001) → (1100, 0010) → (1110, 0000)`. La palabra `1110` se interpreta como `-2`, no como `14`.

Para `w = ancho`, hay a lo sumo `w` vueltas, y una cadena de acarreos puede alcanzar esa cota. Suponiendo operaciones de palabra constantes y entradas que caben en ella, el peor caso es Θ(w) tiempo y Θ(1) palabras auxiliares. Para 32 bits ambos son constantes; no son costes esperados. Si los operandos y el ancho crecen juntos hasta `w` bits, cada operación puede recorrer O(w) bits: una cota de peor caso es O(w²) tiempo y O(w) bits auxiliares.

## Antes de practicar

Para una suma sin signo, convierte el resultado firmado a sus bits bajos con `& mascara`: así `-1` en cuatro bits pasa a `15`. Para obtener además el bit que salió de dos operandos sin signo de `ancho` bits, llama al sumador con `ancho + 2`: la suma cabe como entero positivo. Entonces `total >> ancho` da el acarreo de salida y `total & mascara` la palabra baja.
