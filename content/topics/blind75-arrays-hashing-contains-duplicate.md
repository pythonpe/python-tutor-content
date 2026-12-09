# Contains Duplicate

Un lector registra los números de las cajas que pasan por una puerta. Si registra `[4, 1, 4]`, la caja `4` apareció dos veces. Si registra `[4, 1, 7]`, todas son distintas. Aquí solo queremos responder sí o no, no listar cuáles se repiten. Consulta [el problema original en LeetCode](https://leetcode.com/problems/contains-duplicate/).

Un conjunto conserva una sola copia de cada valor. Al convertir la primera lista con `set()`, quedan dos valores distintos para tres lecturas. En la segunda quedan tres para tres.

```python
print(len(set([4, 1, 4])) < 3)  # True
print(len(set([4, 1, 7])) < 3)  # False
```

## Detectar la repetición mientras recorres la lista

En vez de construir el conjunto completo, empieza con `set()` vacío y guarda los valores a medida que llegan. `valor in vistos` pregunta si el conjunto ya contiene `valor`; `vistos.add(valor)` lo incorpora. **Consulta antes de agregar:** si agregas primero, hasta una primera aparición parecerá repetida.

```python
def contiene_duplicado(datos):
    vistos = set()
    for valor in datos:
        if valor in vistos:
            return True
        vistos.add(valor)
    return False

lecturas = [4, 1, 4]
print(contiene_duplicado(lecturas))
```

[Recorrer la solución](../walkthroughs/blind75-arrays-hashing-contains-duplicate.json)

Antes de cada consulta, `vistos` contiene exactamente los valores de posiciones anteriores. Está vacío al empezar y cada inserción conserva esa regla para la siguiente vuelta. La última lectura de `4` encuentra la primera copia y `return True` termina la función de inmediato. En el escenario sin repetición, cada consulta da `False`; solo cuando se agota la lista se ejecuta `return False`. Una lista vacía también llega directamente a ese retorno. La función devuelve un booleano; es `print()` quien lo muestra.

Con `n` lecturas y `u` valores distintos en la entrada, el tiempo es **O(n) esperado** para enteros de tamaño acotado: cada consulta e inserción cuesta O(1) amortizado esperado. Si se repite enseguida, no se procesa el resto. Con colisiones de hash adversas, el peor caso de tiempo es **O(n²)**. El espacio auxiliar es **O(u)**: el conjunto guarda a lo sumo una entrada por valor distinto.

## Otras formas de detectar repetidos

**Comparar tamaños.** Es la idea del ejemplo inicial, ahora como función. Es breve y tiene las mismas cotas que la solución recomendada, pero construye todo el conjunto aunque el segundo valor ya repita al primero.

```python
def contiene_duplicado_por_tamano(datos):
    return len(set(datos)) < len(datos)

print(contiene_duplicado_por_tamano([4, 1, 4]))  # True
```

**Ordenar y comparar vecinos.** Dos valores iguales quedan juntos después de ordenar. `sorted()` crea una copia y no modifica la entrada. Evita depender del hash: cuesta O(n log n) en el peor caso y usa O(n) espacio auxiliar para la copia y la ordenación. Antes de comparar vecinos, tiene que ordenar toda la lista.

```python
def contiene_duplicado_por_orden(datos):
    ordenados = sorted(datos)
    for i in range(1, len(ordenados)):
        if ordenados[i - 1] == ordenados[i]:
            return True
    return False

print(contiene_duplicado_por_orden([4, 1, 4]))  # True
```

**Usar XOR para marcar bits (solo con IDs de 0 a 63).** Si el lector usa únicamente IDs enteros de `0` a `63`, puedes dedicar un bit a cada ID. `1 << valor` crea una máscara con un solo bit encendido. `vistos & mascara` comprueba si ese bit ya estaba encendido. Si estaba apagado, `vistos ^= mascara` lo enciende: XOR invierte ese bit y deja intactos los demás. La consulta debe ir primero; de otro modo, una repetición apagaría la marca. También podrías encenderla con `vistos |= mascara`, que no borra una marca ya encendida.

```python
def contiene_duplicado_por_bits(datos):
    # Precondición: todos los IDs son enteros de 0 a 63.
    vistos = 0
    for valor in datos:
        mascara = 1 << valor
        if vistos & mascara:
            return True
        vistos ^= mascara
    return False

print(contiene_duplicado_por_bits([4, 1, 4]))  # True
print(contiene_duplicado_por_bits([4, 1, 7]))  # False
```

Con ese rango fijo, el tiempo es O(n) en el peor caso y el espacio auxiliar es O(1): la máscara y las marcas ocupan como máximo 64 bits cada una, sin tabla hash. No es un sustituto para IDs negativos o muy grandes. Tampoco sirve acumular XOR directamente sobre los valores: `[1, 2, 3]` no tiene repetidos y `[1, 1, 2, 2]` sí, pero ambas listas producen `0`.

```python
def xor_total(datos):
    total = 0
    for valor in datos:
        total ^= valor
    return total

print(xor_total([1, 2, 3]))     # 0: no hay repetidos
print(xor_total([1, 1, 2, 2]))  # 0: sí hay repetidos
```

## Del primer repetido a un aviso por caja

Para devolver el primer repetido en vez de un booleano, devuelve `valor` en la rama donde ya estaba en `vistos`, y `None` al terminar sin encontrarlo. Para seguir buscando después del primero, guarda los resultados en una lista con `.append()`; un segundo conjunto puede recordar qué valores ya agregaste a la salida. La lista conserva el orden de detección: no recorras el conjunto para obtener ese orden.

Fíjate solo en el `3` de `[8, 3, 3, 8, 3]`. Las lecturas de `8` se procesan con la misma regla.

| Lectura de `3` | ¿Ya está en `vistos`? | ¿Ya está en `avisados`? | Qué cambia |
| --- | --- | --- | --- |
| Primera | No | No | Guarda `3` en `vistos`; no hay aviso. |
| Segunda | Sí | No | Añade `3` a `salida` y regístralo en `avisados`. |
| Tercera | Sí | Sí | No vuelvas a añadir `3`. Entre esta lectura y la anterior también se registró el aviso de `8`, así que `salida` queda en `[3, 8]`. |
