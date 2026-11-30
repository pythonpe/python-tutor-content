# Pilas, colas y colas de prioridad

Una pila saca primero lo último que entró. Con una lista, append() agrega al final y pop() extrae desde ese mismo extremo. Una cola respeta el orden de llegada. Usa deque con append() y popleft() para ese caso.

Una cola de prioridad extrae primero el valor con menor prioridad numérica si usas heapq. Un montón permite consultar o sacar el mínimo en sucesivas operaciones.

```python
from collections import deque

cola = deque(["Ana", "Luis"])
cola.append("Zoe")
atendido = cola.popleft()
print(atendido, list(cola))
```

[Recorrido paso a paso](../walkthroughs/estructuras-algoritmos-pilas-colas-prioridad.json)

> [!TIP]
> Pregunta si la próxima salida depende del último ingreso, de la llegada o de una prioridad.
