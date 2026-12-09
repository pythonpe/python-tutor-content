# Counting Bits

Al quitar el último bit de `101` obtienes `10`. El desplazamiento `i >> 1` devuelve ese prefijo como entero (2); `i & 1` devuelve el bit perdido (1). Juntos dicen de dónde sacar el conteo de `5`.

```python
i = 0b101
print(f"{i >> 1:b}", i & 1)
```

[Problema original en LeetCode](https://leetcode.com/problems/counting-bits/).

## Una tabla que se llena de izquierda a derecha

Reserva una casilla por entero de `0` a `n` inclusive. La de `0` empieza en cero. Para cada `i` positivo, `i >> 1` es menor que `i`, así que su casilla ya contiene el conteo correcto. Añade `i & 1`: quitar un cero no altera el conteo y quitar un uno lo reduce en uno. Esa relación y la base en cero justifican todas las casillas por inducción. La función recibe `n >= 0`.

```python
def tabla_unos(n):
    tabla = [0] * (n + 1)
    for i in range(1, n + 1):
        tabla[i] = tabla[i >> 1] + (i & 1)
    return tabla

print(tabla_unos(4))
```

[Recorrido: sigue el estado paso a paso](../walkthroughs/counting-bits.json)

Para `i = 2` y `i = 3` se consulta la misma casilla (`1`), pero solo el segundo añade un uno. En `i = 4` se consulta la casilla `2`, que ya estaba lista.

Para `n` como límite inclusivo, hay `n + 1` casillas y `n` iteraciones. En el modelo de palabra donde cabe un índice, el tiempo es Θ(n + 1), el resultado ocupa Θ(n + 1) palabras y el espacio auxiliar, sin la salida, es Θ(1). Son costes deterministas, también de peor caso.

## Alternativa

`bit_count()` evita mantener una recurrencia y es fácil de leer. No reutiliza las respuestas: cuenta los unos de cada entero por separado. Con índices de una palabra ambas opciones son lineales; para enteros grandes el coste de `bit_count()` depende de cuántos dígitos internos tenga cada índice.

```python
def tabla_unos(n):
    return [i.bit_count() for i in range(n + 1)]

print(tabla_unos(4))
```

## Antes de practicar

Una vez construida la tabla, `tabla[2:5]` selecciona los conteos de `2`, `3` y `4`: el extremo derecho no se incluye. Si en cambio buscas cuántas casillas tienen un conteo dado, recorre la tabla y acumula uno por cada coincidencia. La casilla cero también participa.
