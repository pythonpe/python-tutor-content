# Longest Repeating Character Replacement

[Enunciado oficial en LeetCode](https://leetcode.com/problems/longest-repeating-character-replacement/)

Para uniformar un tramo, conserva la letra más frecuente y cambia las demás. No importa cuál elijas si hay empate.

```python
tramo = "ABA"
print(len(tramo) - tramo.count("A"))  # 1
```

## Recalcula el costo al retirar

```python
def tramo_uniforme_mas_largo(texto, cambios):
    if cambios < 0:
        return 0

    frecuencias = {}
    inicio = 0
    mejor = 0

    for fin, letra in enumerate(texto):
        frecuencias[letra] = frecuencias.get(letra, 0) + 1
        while fin - inicio + 1 - max(frecuencias.values()) > cambios:
            sale = texto[inicio]
            frecuencias[sale] -= 1
            if frecuencias[sale] == 0:
                del frecuencias[sale]
            inicio += 1
        mejor = max(mejor, fin - inicio + 1)

    return mejor

print(tramo_uniforme_mas_largo("AABAB", 1))  # 4
```

[Recorrido: observa el estado y el mejor resultado](../walkthroughs/longest-repeating-character-replacement.json)

Subrayado: ventana actual.

`frecuencias` solo contiene letras de la ventana actual. La resta de la condición del `while` cuenta cuántas habría que cambiar. Al retirar una letra, reduce su conteo y bórrala si llega a cero; vuelve a calcular la frecuencia mayor porque puede haber cambiado.

Agregar letras no puede reducir el número mínimo de cambios: la longitud sube en uno y la frecuencia máxima sube a lo sumo en uno. Por eso un inicio descartado no volverá a servir al ampliar por la derecha. Al salir del `while`, tienes el tramo válido más largo que termina en `fin`; compara su longitud con `mejor`.

Con `n` letras y un alfabeto de tamaño `a`, se evalúa la condición `O(n)` veces: cada letra entra una vez y sale a lo sumo una vez. Buscar la frecuencia mayor examina hasta `a` conteos, de modo que el tiempo es `O(n · a)` esperado con diccionarios (`O(n)` para las 26 mayúsculas del original, también como cota de peor caso con ese alfabeto fijo). El espacio adicional es `O(min(n, a))`. No guardes un máximo histórico si necesitas saber el costo exacto de la ventana presente.
