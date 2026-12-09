# Find Median From Data Stream

Llegan lecturas de temperatura una por una. Después de cada lectura quieres saber dónde queda el centro de los datos recibidos, sin volver a ordenarlos todos. Ese centro es la **mediana**: con una cantidad impar, toma el valor central; con una cantidad par, toma el promedio de los dos valores centrales. Los duplicados cuentan como lecturas distintas.

[Problema original en LeetCode](https://leetcode.com/problems/find-median-from-data-stream/)

## Primero, encuentra el centro

Ordena una copia de las lecturas y usa `len(ordenadas) // 2` como índice. Para tres valores es el índice `1`, justo en el centro. Para cuatro es el índice `2`, el de la derecha de la pareja central; su vecino izquierdo está en el índice `1`.

```python
def mediana(lecturas):
    ordenadas = sorted(lecturas)
    centro = len(ordenadas) // 2
    if len(ordenadas) % 2:
        return ordenadas[centro]
    return (ordenadas[centro - 1] + ordenadas[centro]) / 2

print(mediana([8, 2, 1]))
print(mediana([8, 2, 1, 0]))
```

Las copias ordenadas son `[1, 2, 8]` y `[0, 1, 2, 8]`: el programa muestra `2` y `1.5`. Aquí, como en las consultas de la solución, debe haber al menos una lectura.

## Solución recomendada: dos montículos

Solo necesitas acceder a la frontera entre las mitades: el **mayor de la mitad inferior** y el **menor de la superior**. Un montículo de mínimos, como el que ofrece `heapq`, deja el menor valor en la raíz (`monticulo[0]`), sin ordenar toda la lista. `heappush()` agrega un valor y `heappop()` saca la raíz, manteniendo esa propiedad. Para obtener el mayor de la mitad inferior, guarda los opuestos. Por ejemplo, en una lista inicialmente vacía `m`, `heappush(m, -8)` y `heappush(m, -2)` dejan `[-8, -2]`. Luego `heappop(m)` devuelve `-8` y deja `[-2]`. Si niegas el valor extraído, recuperas `8`, listo para insertarlo arriba. Esto funciona también con lecturas negativas.

Mantén dos reglas después de cada inserción:

1. **Orden:** todo valor de la mitad inferior es menor o igual que cualquiera de la superior. Si la mitad inferior está vacía o la lectura no supera su máximo (`-self.inferior[0]`), inserta abajo; si lo supera, inserta arriba.
2. **Tamaño:** la mitad inferior tiene el mismo número de elementos que la superior o uno más. Si la inferior acumula dos más, pasa su máximo a la superior. Si la superior queda más grande, pasa su mínimo a la inferior. Solo hace falta un traslado: una inserción cambia la diferencia en una unidad y el traslado la cambia en dos. Mover el valor de frontera conserva el orden; mover cualquier otro podría romperlo.

Por eso, con un total impar, el máximo inferior queda justo en el centro. Con un total par, las dos raíces, interpretadas con sus signos originales, dan la pareja central.

```python
from heapq import heappush, heappop

class MedianFinder:
    def __init__(self):
        self.inferior = []
        self.superior = []

    def addNum(self, num):
        if not self.inferior or num <= -self.inferior[0]:
            heappush(self.inferior, -num)
        else:
            heappush(self.superior, num)

        if len(self.inferior) > len(self.superior) + 1:
            heappush(self.superior, -heappop(self.inferior))
        elif len(self.superior) > len(self.inferior):
            heappush(self.inferior, -heappop(self.superior))

    def findMedian(self):
        mayor_inferior = -self.inferior[0]
        if len(self.inferior) > len(self.superior):
            return mayor_inferior
        return (mayor_inferior + self.superior[0]) / 2

flujo = MedianFinder()
for lectura in [8, 2, 1, 0]:
    flujo.addNum(lectura)
    print(flujo.findMedian())
```

[Recorrido: cómo se mueve la frontera](../walkthroughs/find-median-from-data-stream.json)

Prueba también las llegadas `[2, 8, 9]`: al insertar `9`, la superior queda con `8` y `9`. Ahora el traslado va en sentido contrario: `8` baja y se guarda como `-8`. La última mediana es `8`.

Si `n` es el número de lecturas almacenadas, insertar hace un número fijo de operaciones de montículo, cada una con hasta `O(log(n + 1))` comparaciones en el peor caso. Contando el crecimiento de las listas de Python, el coste por inserción es `O(log(n + 1))` amortizado: una realocación puntual puede copiar `O(n)` elementos. Consultar en `O(1)` sí es de peor caso. El almacenamiento es `Θ(n)`. Se supone coste constante por operación con los enteros acotados del problema; no se necesita una hipótesis sobre el orden de llegada.

## Alternativa: mantener una lista ordenada

`insort()` busca por dónde insertar en una lista ya ordenada. Es más corto y deja todos los datos en orden, pero encontrar el índice en `O(log(n + 1))` no evita desplazar hasta `O(n)` elementos en el peor caso. La mediana se consulta en `O(1)` de peor caso por índice y se almacenan `Θ(n)` elementos.

```python
from bisect import insort

class MedianFinder:
    def __init__(self):
        self.valores = []

    def addNum(self, num):
        insort(self.valores, num)

    def findMedian(self):
        n = len(self.valores)
        centro = n // 2
        if n % 2:
            return self.valores[centro]
        return (self.valores[centro - 1] + self.valores[centro]) / 2

flujo = MedianFinder()
for lectura in [8, 2, 1, 0]:
    flujo.addNum(lectura)
    print(flujo.findMedian())
```

Para reutilizar los montículos en las prácticas, fíjate en dos momentos. Justo después de `addNum()`, `-flujo.inferior[0]` es el centro izquierdo (o el único centro si el total es impar). Y si solo quieres emitir una alerta ante una mediana superior a un umbral, compara **después** de incorporar cada lectura; puedes guardar su índice con `enumerate()` empezando en cero.
