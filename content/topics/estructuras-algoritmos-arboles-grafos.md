# Grafos: recorridos en anchura y en profundidad

Desde la sala A puedes ir a B o a C. Desde C puedes volver a A o ir a D. También puedes llegar a D pasando por B y E. El mapa es un **grafo dirigido**: cada sala es un nodo y cada flecha permite pasar en un solo sentido. En el diccionario, `grafo["C"]` enumera los vecinos de C, es decir, los destinos a los que sale una flecha desde C. `grafo["D"]` es una lista vacía porque desde D no sale ninguna flecha.

A → C → A es un **ciclo**: sigues las flechas y vuelves a la sala de partida. Este mapa no es un árbol; en un árbol no puedes seguir un ciclo. Para explorar el mapa sin repetir salas, separa `pendientes` (por dónde falta pasar), `vistos` (las salas ya marcadas) y `orden` (las salas exploradas, en el orden del recorrido).

- **Búsqueda en anchura (BFS):** `pendientes` es una cola. Con `popleft()` sale el nodo que más tiempo lleva esperando. Marca cada nodo al encolarlo, incluido el inicial, para que no entre dos veces. Después del inicio exploras los nodos a un salto, luego los de dos y así sucesivamente.
- **Búsqueda en profundidad (DFS):** `pendientes` es una pila. Con `pop()` sale el último nodo apilado. En esta versión, marcas cada nodo la primera vez que sale de la pila. Dos rutas pueden dejar el mismo nodo pendiente; si ya lo exploraste cuando vuelve a salir, `continue` salta el resto de esa vuelta. Al recorrer `reversed(grafo[nodo])`, apilas primero el último vecino de la lista: desde A apilas C y luego B para que B salga primero.

Antes de ejecutar, predice los dos órdenes desde A. En ambos casos `pendientes` empieza solo con A; en BFS, A ya está en `vistos`, mientras que en DFS `vistos` empieza vacío.

```python
from collections import deque

grafo = {"A": ["B", "C"], "B": ["E"], "C": ["A", "D"],
         "E": ["D"], "D": []}

def bfs(grafo, inicio):
    pendientes = deque([inicio])
    vistos = {inicio}
    orden = []
    while pendientes:
        nodo = pendientes.popleft()
        orden.append(nodo)
        for vecino in grafo[nodo]:
            if vecino not in vistos:
                vistos.add(vecino)
                pendientes.append(vecino)
    return orden

def dfs(grafo, inicio):
    pendientes = [inicio]
    vistos = set()
    orden = []
    while pendientes:
        nodo = pendientes.pop()
        if nodo in vistos:
            continue
        vistos.add(nodo)
        orden.append(nodo)
        for vecino in reversed(grafo[nodo]):
            if vecino not in vistos:
                pendientes.append(vecino)
    return orden

print("BFS:", " ".join(bfs(grafo, "A")))
print("DFS:", " ".join(dfs(grafo, "A")))
```

[Comparar los dos recorridos en el mismo mapa](../walkthroughs/estructuras-algoritmos-arboles-grafos.json)

Después de explorar B, en ambos recorridos quedan C y E pendientes. En BFS, C sigue al frente y E queda detrás. En DFS, E queda encima de C y sale primero: la pila lleva el recorrido por B y E hasta D antes de volver a C. Al explorar C, ninguno agrega A otra vez a `pendientes`: A ya está en `vistos`.

> [!TIP]
> En BFS, mira `vistos` antes de encolar un vecino, no solo las salas que aparecen en `orden`. Cuando sale E, D todavía no está en `orden`, pero C ya lo puso en la cola. Por eso E no vuelve a encolar D.

Para comprobar cuándo actúa `continue`, añade `grafo["B"].append("C")` antes de los dos `print()`. En DFS, al explorar B apilas otra C aunque ya había una pendiente: todavía no estaba en `vistos`. Cuando extraes C por segunda vez, ya está marcada y la saltas. En BFS no agregas esa copia porque C se marcó al encolarla desde A.

El orden puede cambiar si reordenas los vecinos, pero desde el mismo inicio ambos recorridos exploran el mismo conjunto de nodos alcanzables. Si solo necesitas contarlos, al final de `dfs()` devuelve `len(vistos)` en vez de `orden`: cuenta cada nodo una vez, incluido el inicio, y no cuenta las salas a las que no llegaste.

## Medir la distancia en saltos

Cada flecha cuenta como un salto. En BFS, guarda `(nodo, saltos)` en la cola: el inicio tiene distancia `0` y cada vecino nuevo queda a `saltos + 1`. La asignación `nodo, saltos = pendientes.popleft()` separa el par extraído en el nombre de la sala y su distancia. Cuando extraes el destino ya tienes la distancia mínima, porque la cola atiende primero los nodos a menor distancia. En el mapa, DFS llega primero a D por A → B → E → D, que tiene tres saltos. Con BFS obtienes la distancia del camino A → C → D: `2`. El código calcula la distancia; no devuelve la ruta.

```python
from collections import deque

grafo = {"A": ["B", "C"], "B": ["E"], "C": ["A", "D"],
         "E": ["D"], "D": []}
inicio, fin = "A", "D"
pendientes = deque([(inicio, 0)])
vistos = {inicio}
distancia = None
while pendientes:
    nodo, saltos = pendientes.popleft()
    if nodo == fin:
        distancia = saltos
        break
    for vecino in grafo[nodo]:
        if vecino not in vistos:
            vistos.add(vecino)
            pendientes.append((vecino, saltos + 1))
print(distancia)
```

Con `fin = "D"` se muestra `2`. Si cambias a `fin = "A"`, el destino es el inicio y el primer par da `0`. Con `fin = "Z"`, se agota la cola y se muestra `None`: no encontraste un camino. El número mínimo de saltos no tiene por qué dar el menor coste si las conexiones tienen costes distintos.

Para convertir el ejemplo en una función que reciba `grafo`, `inicio` y `fin`, inicializa la cola y `vistos` dentro de la función. Puedes hacer `return saltos` al encontrar `fin`, en lugar de guardar el valor y usar `break`. Deja `return None` después del bucle: solo se alcanza si la cola se vacía sin encontrar el destino.
