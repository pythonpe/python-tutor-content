# Encode and Decode Strings

Quiero guardar varias etiquetas en una sola cadena y recuperarlas en orden, sin confundir una etiqueta vacía con la falta de etiquetas. Si solo uso `#` para separar, no sé si el `#` de `a#` es parte de la etiqueta o un límite. [Problema original en LeetCode](https://leetcode.com/problems/encode-and-decode-strings/).

```python
texto = '2#a#'
print(texto[2:4])
print(len('ñ🙂'))
```

Escribe cada campo como su longitud decimal, `#` y luego el contenido. La longitud cuenta caracteres de `str`, no bytes. Al leer, `find("#", cursor)` busca el separador desde el inicio de la cabecera actual. Desde el carácter siguiente, corta exactamente la longitud indicada y mueve el cursor al final del campo. El decodificador presupone que recibe texto generado por el codificador, no un protocolo para datos arbitrarios.

```python
def codificar(campos):
    return ''.join(f'{len(campo)}#{campo}' for campo in campos)

def decodificar(texto):
    campos = []
    cursor = 0
    while cursor < len(texto):
        separador = texto.find('#', cursor)
        largo = int(texto[cursor:separador])
        inicio = separador + 1
        fin = inicio + largo
        campos.append(texto[inicio:fin])
        cursor = fin
    return campos

paquete = codificar(['', 'a#', 'ñ'])
print(decodificar(paquete))
```

[Recorrer la solución](../walkthroughs/blind75-arrays-hashing-encode-and-decode-strings.json)

Al empezar cada vuelta el cursor apunta a una cabecera, no al contenido. La búsqueda termina en el `#` de esa cabecera; el corte posterior se guía por la longitud, no por lo que encuentre dentro. Incluso `0#` avanza dos posiciones. `""` sin cabecera devuelve `[]`, mientras que `"0#"` devuelve `[""]`. Con `m` campos, `L` caracteres de contenido, `H` caracteres de cabecera y `D` dígitos de la mayor longitud, el paquete ocupa `L + H`. Para longitudes representables en una palabra de máquina (conversión decimal acotada), cada operación recorre sus propios caracteres y ambas funciones cuestan O(L + H) tiempo en el peor caso. Al codificar hay O(L + H + m) memoria auxiliar para los fragmentos antes de unirlos; al decodificar hay O(D + 1) espacio auxiliar aparte de la salida O(L + m).

Las dos variantes cambian una sola decisión. Con una cabecera de dos posiciones, `f"{len(campo):02d}"` rellena con ceros si la longitud es menor que 10; no recorta si supera 99, así que hay que validar antes. Para leer solo el primer campo con el formato original, tras calcular `fin` devuelve dos cortes: el campo y `texto[fin:]`, el sufijo intacto.
