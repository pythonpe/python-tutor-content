# Medir antes de optimizar

Un lector de pulseras recibe muchas consultas sobre el mismo lote de códigos autorizados. Si guarda los códigos en una lista, puede consultarla con `in`. Si construye un conjunto una vez, también puede usar `in` y reutilizarlo en cada consulta. Antes de comparar tiempos, comprueba que el cambio conserva la respuesta que necesita el lector: si el código está autorizado o no.

## Primero, comprueba la respuesta

Construye el conjunto a partir de la lista y consulta los mismos códigos en ambas versiones. Cada par de prueba trae un `codigo` y el booleano `esperado`. El `for` separa esos dos valores en cada vuelta. `assert` comprueba que las dos respuestas coincidan con la esperada; si alguna no coincide, Python detiene el ejemplo con `AssertionError`.

```python
lista = [17, 23, 17]
conjunto = set(lista)

for codigo, esperado in [(17, True), (23, True), (-1, False)]:
    en_lista = codigo in lista
    en_conjunto = codigo in conjunto
    assert en_lista == esperado and en_conjunto == esperado
    print(codigo, en_lista, en_conjunto)
```

```text
17 True True
23 True True
-1 False False
```

El conjunto guarda el `17` una sola vez. Eso no cambia la respuesta de pertenencia, aunque sí cambiaría un programa que necesitara contar las apariciones. Las comprobaciones cubren dos aciertos y un fallo; no sustituyen a las pruebas de otros casos que requiera tu programa.

## Cuenta el trabajo antes de cronometrarlo

Para contar las revisiones de la búsqueda lineal, empieza en cero. Por cada elemento que compares con el objetivo, suma una revisión. Al primer acierto, devuelve `True` y el recuento; si se agotan los datos, devuelve `False` y el recuento. En `[17, 23, 17]`, buscar `23` devuelve `(True, 2)`, buscar `17` devuelve `(True, 1)` y buscar `-1` devuelve `(False, 3)`. Una lista vacía devuelve `(False, 0)` porque no hay nada que comparar.

Cuanto más tarde aparezca el código en la lista, más elementos revisas. Si no aparece, revisas los `n` elementos y duplicar el tamaño duplica el recuento. Para un conjunto de enteros, una consulta de pertenencia cuesta tiempo constante en promedio: su coste promedio no crece con el tamaño del conjunto. Esto describe cómo crece el trabajo; no dice cuántos milisegundos tardará ni incluye construir el conjunto.

[Recorrido del crecimiento](../walkthroughs/estructuras-algoritmos-medir-antes-optimizar.json)

## Mide la misma consulta en ambas versiones

En cada tamaño, ambas colecciones contienen los mismos códigos y se les pide buscar `-1`, que no está en ninguna. `repeat()` recibe una función sin argumentos: `lambda: objetivo in lista` y `lambda: objetivo in conjunto` dejan la búsqueda pendiente hasta que se llama a esa función. `number` indica cuántas consultas hace por tanda; `repeat` indica cuántas tandas mide. Devuelve un tiempo total en segundos por tanda.

```python
from timeit import repeat

objetivo = -1
for n in (100, 1000, 10000):
    lista = list(range(n))
    conjunto = set(lista)
    assert objetivo not in lista and objetivo not in conjunto

    t_lista = repeat(lambda: objetivo in lista, number=1000, repeat=3)
    t_conjunto = repeat(lambda: objetivo in conjunto, number=1000, repeat=3)
    print(n, "lista (ms):", [round(t * 1000, 3) for t in t_lista])
    print(n, "conjunto (ms):", [round(t * 1000, 3) for t in t_conjunto])
```

Para cada tamaño, compara las tres tandas de la lista con las tres del conjunto. Cada número es el tiempo total en milisegundos de mil consultas, no el tiempo de una sola. Si ves `0.0`, la duración no se distingue de cero con la resolución del reloj y el redondeo usados; no significa que la consulta no cueste tiempo. Si los tiempos se parecen o cambian de orden entre tandas, no saques una conclusión de una sola cifra. El equipo, el intérprete y la carga del momento influyen. Aquí solo medimos fallos; un acierto al principio de la lista puede terminar mucho antes.

> [!TIP]
> Si partes de una lista y solo haces una consulta por lote, mide la consulta en esa lista frente a construir el conjunto y hacer la misma consulta. En la prueba anterior, `set(lista)` quedó fuera del cronómetro porque queríamos medir consultas con las colecciones ya preparadas.
