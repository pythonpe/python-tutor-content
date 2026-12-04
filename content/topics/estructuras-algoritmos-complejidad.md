# Complejidad temporal y espacial

## Parte 1 · Qué contamos cuando crece la entrada

Tienes una lista de lecturas y quieres saber cuántos valores distintos hay. Si llega otro `2`, tienes que leerlo, pero no necesitas guardarlo otra vez.

`set()` crea un conjunto vacío. En cada vuelta, `vistos.add(dato)` incorpora el valor si aún no está en el conjunto. Si ya está, el conjunto no cambia. Al final, `len(vistos)` cuenta los valores distintos.

```python
datos = [2, 7, 2]
vistos = set()
for dato in datos:
    vistos.add(dato)
print(len(vistos))
```

[Recorrido: visitas frente a valores guardados](../walkthroughs/estructuras-algoritmos-complejidad.json)

Llamamos `n` al tamaño de la entrada: aquí es la cantidad de elementos en `datos`, incluidas las repeticiones. La **complejidad temporal** describe cómo crece el trabajo; para estudiarlo, podemos contar visitas u otras operaciones en vez de cronometrar el programa. La **complejidad espacial auxiliar** describe cómo crece la memoria extra que necesita el procesamiento; aquí contamos los valores extra que se conservan, no sus bytes ni los elementos de la lista de entrada.

| Entrada | Visitas | Valores guardados al final | Salida |
| --- | ---: | ---: | ---: |
| `[2, 7, 2]` | 3 | 2 | `2` |
| `[2, 7, 2, 7, 2, 7]` | 6 | 2 | `2` |
| `[2, 7, 3, 4, 5, 6]` | 6 | 6 | `6` |

El bucle hace exactamente `n` visitas, con una llamada a `vistos.add(dato)` por visita, aunque el conjunto no cambie. El conjunto nunca elimina valores, así que al final ocupa su mayor tamaño. Puede guardar hasta `n` valores si todos son distintos. Si solo quisieras contar visitas, bastaría un contador: harías las mismas visitas, pero ocuparías un número fijo de posiciones para valores extra, aunque los valores cambien.

### Cómo leer Big O

En `O(n)`, la `n` describe una forma de crecer: al duplicar la entrada, se duplica la referencia con la que comparamos el coste. La `O` dice que esa referencia, multiplicada por un número fijo, puede servir de **cota superior** a partir de cierto tamaño. Las `n` visitas del ejemplo encajan exactamente en esa cota, pero no hace falta que el recuento sea igual a `n`.

Supón que haces dos pasadas completas y tres operaciones fijas fuera de los bucles. Si cuentas una operación por visita, el coste es `2n + 3`. Cuando `n ≥ 1`, puedes acotar las tres operaciones fijas por `3n`. Así, `2n + 3` nunca supera `2n + 3n`, es decir, `5n`. Cinco es un multiplicador fijo; por eso `2n + 3` también es `O(n)`.

Por esa misma razón, si el recuento es `n² + 2n + 3`, lo puedes acotar con un múltiplo fijo de `n²`: para `n ≥ 1`, tanto `n` como `1` son menores o iguales que `n²`. Cuando hay varias cotas válidas, busca la que mejor describa el crecimiento. `2n + 3` también cabe debajo de un múltiplo de `n²`, pero `O(n)` da una cota más ajustada.

Para las lecturas, si cada inserción en el conjunto cuesta tiempo constante en promedio, el trabajo total es `O(n)`. En el peor caso todos los valores son distintos, así que el espacio auxiliar también es `O(n)`. Si solo cuentas visitas, el trabajo sigue siendo `O(n)` y el espacio auxiliar pasa a `O(1)`: aquí la referencia es `1`, porque el número de posiciones extra queda acotado por una constante.

> [!TIP]
> Antes de escribir la `O`, anota qué estás contando y para qué caso. Big O habla de crecimiento, no de segundos, y no significa «peor caso» por sí sola. Las dos primeras listas imprimen `2`, pero una exige el doble de visitas que la otra.

## Parte 2 · Reconocer patrones de crecimiento

**Constante, `O(1)`.** Leer `datos[0]` en una lista no vacía requiere un solo acceso a una posición, tanto si hay tres elementos como si hay seis. Constante no significa «exactamente una operación»: significa que puedes acotar el trabajo por un número fijo, aunque varíe entre ejecuciones.

**Lineal, `O(n)`.** Una pasada completa visita cada elemento. Si haces dos pasadas seguidas, sumas `n + n` visitas. Duplicar `n` duplica las visitas en ambos casos.

### Logarítmico: reducir a la mitad

Imagina que te quedan ocho candidatos y cada ronda te permite descartar al menos la mitad sin revisarlos uno por uno. Para contar solo las reducciones, el ejemplo guarda cuántos quedan, no una lista de candidatos. `// 2` divide por dos y redondea hacia abajo; el bucle se detiene cuando quedan cero o uno.

```python
quedan = 8
rondas = 0
while quedan > 1:
    quedan = quedan // 2
    rondas += 1
print(rondas)
```

[Recorrido: reducir 8 y 16 candidatos](../walkthroughs/estructuras-algoritmos-complejidad-mitades.json)

Desde 8 quedan `4`, `2` y `1`: tres reducciones. Desde 16, la primera te deja en 8 y solo necesitas una ronda más en total. Con 9 la primera reducción deja 4; con 0 o 1 no se ejecuta el bucle. `log₂ n` es el exponente al que elevas 2 para obtener `n`: `2³ = 8`. En el programa, cuando `n` es positivo, el número de reducciones es `log₂ n` redondeado hacia abajo. Si cada ronda cuesta tiempo constante, el trabajo es **logarítmico**, `O(log n)`. Copiar media lista en cada ronda no tendría ese coste por ronda. En búsqueda binaria, el orden de los datos permite elegir qué mitad descartar al comparar con el valor central; el tema de búsqueda binaria desarrolla esa decisión.

### Cuadrático: una vuelta por cada par

En dos bucles anidados, el interior vuelve a empezar en cada vuelta exterior. Aquí cada par de **posiciones** cuenta: los dos `2` ocupan posiciones distintas, y cada posición también forma un par consigo misma. El recorrido numera las posiciones a partir de 1 para que puedas seguir las filas y las columnas.

```python
datos = [2, 7, 2]
pares = 0
for primero in datos:
    for segundo in datos:
        pares += 1
print(pares)
```

[Recorrido: una cuadrícula de pares](../walkthroughs/estructuras-algoritmos-complejidad-pares.json)

Cada vuelta exterior completa una fila con `n` incrementos. Hay `n` filas, así que el trabajo crece como `n × n`: **cuadrático**, `O(n²)`. Con seis datos hay 36 incrementos en vez de 9. La cuadrícula sirve para ver el trabajo, pero el programa no la guarda: conserva un contador y los valores de las vueltas actuales. El espacio auxiliar es `O(1)` en nuestro modelo.

| Patrón para comparar | Forma de crecimiento | Al pasar de 8 a 16 datos |
| --- | --- | --- |
| Un acceso por índice | `O(1)` | 1 → 1 acceso |
| Reducir hasta quedar con uno | `O(log n)` | 3 → 4 rondas |
| Visitar todos los datos | `O(n)` | 8 → 16 visitas |
| Visitar los `n` elementos originales en cada ronda de reducción | `O(n log n)` | 24 → 64 visitas (8 × 3 y 16 × 4) |
| Recorrer todos los pares de posiciones | `O(n²)` | 64 → 256 incrementos |

Para entender `O(n log n)`, compara tres versiones de la reducción. Desde ocho candidatos, las tres hacen tres rondas. Si solo actualizas el contador, haces tres reducciones. Si antes de cada reducción visitas los ocho datos **originales**, haces `8 + 8 + 8 = 24` visitas. El trabajo de esta versión es `O(n log n)`: multiplicas `n` visitas por un número logarítmico de rondas. Si visitas solo los que **quedan** al inicio de la ronda, haces `8 + 4 + 2 = 14`. En esta última versión el trabajo por ronda también se reduce al menos a la mitad: la suma de las visitas no llega al doble del tamaño inicial, así que el trabajo es `O(n)`.

Prueba a predecir los dos recuentos de visitas si empiezas con nueve. Las rondas empiezan con `9`, `4` y `2` candidatos: son `27` visitas al volver siempre a los originales y `15` al recorrer solo los que quedan. La tabla compara recuentos, no segundos.

### Dos usos de una pasada

Para obtener sumas parciales, mantén un total que empieza en cero. Con `2`, `3` y `-1`, el total pasa de `0` a `2`, luego a `5` y luego a `4`. Después de cada suma, añade el total a la lista de resultados: obtienes `[2, 5, 4]`. Puedes hacer lo mismo con un iterador, que entrega los datos uno a uno sin volver al principio; si está vacío, no añades nada. Haces una suma por elemento y conservas un acumulador. La lista que devuelves ocupa espacio `O(n)`; aparte de esa salida, solo usas espacio `O(1)` en el modelo de posiciones para valores.

Para detectar una repetición, comprueba `dato in vistos` **antes** de llamar a `vistos.add(dato)`. En una función, `return True` detiene la lectura al encontrar el primer repetido. Coloca `return False` después del bucle: solo entonces sabes que no hubo repetición, incluso si no había datos. Con `[2, 2, 7]` haces dos visitas y dejas el `7` sin leer; con `[2, 7, 2]` haces tres. Si no hay repeticiones, haces `n` visitas y guardas `n` valores. Para el mismo tamaño de entrada, la posición del primer repetido cambia el trabajo.

El resultado correcto no basta para saber cuánto trabajo hizo un programa. Si recalculas cada suma parcial desde el comienzo, con tres datos lees `1 + 2 + 3 = 6` valores en vez de tres; con seis, haces 21 lecturas en vez de seis. Si guardas lo visto en una lista, buscar un valor que no está requiere recorrer todo lo guardado. Con seis datos distintos, las búsquedas hacen `0 + 1 + 2 + 3 + 4 + 5 = 15` comparaciones. Un conjunto usa el **hash** (un número que calcula a partir del valor) para orientar la búsqueda, en vez de consultar el historial en orden. La consulta tiene coste constante en promedio bajo el mismo supuesto que la inserción. En los ejercicios, comprueba primero el resultado y luego sigue con el dedo qué datos vuelves a leer o comparar.
