# Pilas, colas y colas de prioridad

En una mesa de ayuda, Zoe pide ayuda para configurar su cuenta, Luz avisa que no puede entrar y Ana quiere cambiar su foto. Llegan en ese orden. Si registraste mal la última solicitud, deshaces la de Ana. Si atiendes por orden de llegada, empiezas por Zoe. Si atiendes lo más urgente primero, empiezas por Luz.

## Pila: entra y sale por la derecha

Una **pila** sigue la regla LIFO: el último en entrar es el primero en salir. Con una lista, `append()` agrega al final y `pop()` extrae de ese mismo extremo.

```python
pila = ["Zoe", "Luz"]
pila.append("Ana")
primera = pila.pop()
segunda = pila.pop()
print("Pila:", primera, segunda)
```

[Recorrido de la pila](../walkthroughs/estructuras-algoritmos-pilas-colas-prioridad-pila.json)

Antes de agregar a Ana, la siguiente era Luz. `append()` pone a Ana al final: sale primero. Al quitarla, Luz vuelve a quedar al final. El programa imprime `Pila: Ana Luz`.

## Cola FIFO: entra por la derecha, sale por la izquierda

Una **cola FIFO** sigue la regla del primero en entrar, primero en salir. `deque(["Zoe", "Luz"])` crea la cola en ese mismo orden: Zoe queda al frente. `append()` agrega a la derecha, pero `popleft()` extrae de la izquierda.

```python
from collections import deque

cola = deque(["Zoe", "Luz"])
cola.append("Ana")
primera = cola.popleft()
segunda = cola.popleft()
print("Cola:", primera, segunda)
```

[Recorrido de la cola FIFO](../walkthroughs/estructuras-algoritmos-pilas-colas-prioridad-cola.json)

Agregar a Ana no cambia quién está al frente. Al quitar a Zoe, Luz pasa a estar al frente y sale en la segunda extracción. El programa imprime `Cola: Zoe Luz`.

`pop()` y `popleft()` devuelven el elemento que quitan. Si la estructura está vacía, la extracción lanza `IndexError`. Puedes comprobar si queda algo con `if pila:` o `if cola:`.

## Una pila para emparejar paréntesis

Cuando encuentres `"("`, guárdalo con `append()`. Cuando encuentres `")"`, su pareja es la apertura pendiente más reciente: quítala con `pop()`. Si la pila está vacía al encontrar un cierre, ese cierre no tiene pareja. Al terminar, la pila debe estar vacía; `not pila` comprueba eso.

Cuenta los paréntesis de `")("`: hay uno de cada tipo, pero el cierre aparece cuando la pila aún está vacía. Con `"(()"`, el cierre sí encuentra pareja; el problema se descubre al final, cuando queda una apertura pendiente. El texto vacío, en cambio, no deja ningún paréntesis sin pareja.

## Cola de prioridad: sale el menor par

Vuelven las mismas solicitudes, en el mismo orden: Zoe, Luz y Ana. Ahora cada una lleva un número de prioridad: `3`, `1` y `3`. En este ejemplo, cuanto menor sea el número, más urgente es la solicitud.

Guarda cada solicitud como un par `(prioridad, nombre)`. Python compara primero la prioridad; si los números empatan, compara los nombres. Así, `(3, "Ana")` es menor que `(3, "Zoe")` aunque Ana haya llegado después. Si quisieras desempatar por llegada, podrías guardar el número de llegada como segundo dato, antes del nombre.

`heapq.heapify()` reorganiza una lista en el mismo lugar como **montículo mínimo**: el menor par queda al principio. `heapq.heappop()` quita y devuelve ese par y deja el nuevo mínimo al principio. Copia antes con `list(solicitudes)` si quieres preservar una lista de entrada; `list()` también recoge los elementos de un iterador en una lista nueva.

```python
import heapq

solicitudes = [(3, "Zoe"), (1, "Luz"), (3, "Ana")]
monticulo = list(solicitudes)
heapq.heapify(monticulo)
orden = []
while monticulo:
    prioridad, nombre = heapq.heappop(monticulo)
    orden.append(nombre)
print(" ".join(orden))
```

[Recorrido de las extracciones del montículo](../walkthroughs/estructuras-algoritmos-pilas-colas-prioridad.json)

Sale Luz por su prioridad `1`. Al quitarla quedan dos solicitudes con prioridad `3`: el nuevo mínimo es Ana por el desempate entre nombres. Después sale Zoe. `while monticulo:` se detiene cuando ya no queda nada que extraer. La salida es `Luz Ana Zoe`.

En una copia del bloque de la cola de prioridad, cambia la prioridad de Ana de `3` a `0` sin moverla de lugar. Deja intactos los bloques de pila y cola FIFO. Antes de ejecutarlos, predice quién saldrá primero y quién quedará como siguiente justo después de esa extracción. ¿En cuál cambia la respuesta respecto al ejemplo original? Compruébalo con las dos primeras extracciones de cada bloque.

> [!TIP]
> La primera posición del montículo contiene el mínimo, pero el resto de la lista no tiene por qué estar ordenado. Para conocer el orden de atención sin modificar la lista original, extrae los mínimos de una copia como en el ejemplo.
