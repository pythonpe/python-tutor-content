# Reverse Bits

Para añadir una posición a la derecha de `10`, desplázalo a la izquierda: queda `100`. Luego `|` coloca el bit que sacaste con `fuente & 1`: el cero recién abierto pasa a uno y queda `101`. El formato `:03b` muestra al menos tres posiciones binarias; no cambia el entero.

```python
fuente = 0b0011
destino = 0b10
print(f"{(destino << 1) | (fuente & 1):03b}")
```

[Problema original en LeetCode](https://leetcode.com/problems/reverse-bits/).

## Leer desde la derecha y construir en orden inverso

La función recibe un entero no negativo que cabe en `ancho` posiciones. Empieza con destino cero. En cada vuelta, añade a la derecha del destino el último bit de la fuente y desplaza la fuente a la derecha. Después de `k` vueltas el destino contiene, de izquierda a derecha, los primeros `k` bits leídos de derecha a izquierda. Recorre exactamente `ancho` posiciones: si la fuente llega a cero temprano, sus ceros restantes todavía se anexan al destino. Usa `ancho=32` para invertir una palabra de 32 bits; aquí usamos cuatro para poder seguirla completa.

```python
def invertir_bits(fuente, ancho=32):
    destino = 0
    for _ in range(ancho):
        destino = (destino << 1) | (fuente & 1)
        fuente >>= 1
    return destino

print(f"{invertir_bits(0b0011, 4):04b}")
```

[Recorrido: sigue el estado paso a paso](../walkthroughs/reverse-bits.json)

Con `0011`, las primeras dos vueltas construyen `11`. La fuente ya vale cero, pero faltan dos posiciones del ancho declarado: anexarlas transforma `11` en `1100`.

Para `w = ancho`, hay exactamente `w` vueltas. Si los operandos caben en una palabra, el tiempo es Θ(w + 1) y el espacio auxiliar Θ(1) palabras, costes deterministas. Con `w = 32` ambos son constantes. Si `w` crece y los enteros dejan de caber en una palabra, los desplazamientos pueden copiar hasta `w` bits por vuelta: O(w² + 1) tiempo y O(w + 1) bits auxiliares.

## Alternativa

La cadena hace explícito el relleno y `[::-1]` invierte sus caracteres. Convierte de binario a entero al final. A cambio materializa copias de longitud `w` y oculta cómo se coloca cada bit.

```python
def invertir_bits(fuente, ancho=32):
    if ancho == 0:
        return 0
    bits = f"{fuente:0{ancho}b}"
    return int(bits[::-1], 2)

print(f"{invertir_bits(0b0011, 4):04b}")
```

## Antes de practicar

Puedes separar una franja baja con `(1 << ancho) - 1` y `&`, sin tocar la parte alta. Para reemplazar esa franja, conserva arriba `((palabra >> ancho) << ancho)`, que deja ceros abajo, y combínala con `|` y la franja invertida. También puedes desempacar campos iguales: `palabra >> ancho` aísla el alto si la palabra contiene exactamente dos campos; `&` con la máscara aísla el bajo.
