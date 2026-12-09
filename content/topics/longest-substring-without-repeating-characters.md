# Longest Substring Without Repeating Characters

[Enunciado oficial en LeetCode](https://leetcode.com/problems/longest-substring-without-repeating-characters/)

Una ventana es un tramo contiguo entre dos índices. Al añadir una letra, la ventana deja de ser válida si esa letra ya estaba dentro.

```python
tramo = "ab"
print("b" in tramo)  # True: añadir otra b repetiría la letra
```

## Salta la aparición anterior

```python
def longitud_sin_repetidos(texto):
    ultima_posicion = {}
    inicio = 0
    mejor = 0

    for fin, caracter in enumerate(texto):
        if caracter in ultima_posicion:
            inicio = max(inicio, ultima_posicion[caracter] + 1)
        ultima_posicion[caracter] = fin
        mejor = max(mejor, fin - inicio + 1)

    return mejor

print(longitud_sin_repetidos("abbac"))  # 3
```

[Recorrido: observa el estado y el mejor resultado](../walkthroughs/longest-substring-without-repeating-characters.json)

Subrayado: ventana actual.

Antes de leer la siguiente letra, la ventana no tiene repetidos. Si la letra nueva ya aparece dentro, cualquier ventana que conserve esa aparición tendría dos copias: el primer inicio válido queda un lugar después. Si la aparición previa está fuera, la ventana sigue siendo válida. `max()` impide que el inicio retroceda. Actualiza la última posición después de la consulta para no confundir la letra nueva con la anterior.

Después del ajuste, la ventana es la más larga que termina en `fin` sin repetir caracteres. Al tomar su longitud en cada vuelta, `mejor` conserva la mejor de todos los finales. Con `n` caracteres y `d` distintos, el tiempo es `O(n)` esperado por las operaciones del diccionario (cota de peor caso `O(n · d)` si colisionan las claves); el espacio adicional es `O(d)`.

Para devolver el tramo, guarda sus límites al mejorar la longitud y corta el texto al final. Para limitar los valores distintos en vez de prohibir duplicados, cuenta sus apariciones y borra la clave cuando salga la última copia. El número de claves indica cuántos valores distintos quedan.
