# Course Schedule

Si el curso 2 exige el 1, dibuja la flecha de 1 a 2. El par de entrada es `(curso, previo)`, al revés de la flecha. El grado de entrada es la cantidad de flechas que llegan al curso: al acabar un requisito se resta uno.

[Problema original en LeetCode](https://leetcode.com/problems/course-schedule/)

```python
faltan = [0, 0, 1]
print([i for i in range(len(faltan)) if faltan[i] == 0])
```

## Solución recomendada

El algoritmo de Kahn usa una cola de cursos sin requisitos pendientes. `popleft()` toma el más antiguo de la cola sin desplazar elementos. Al añadir un curso al orden, baja el contador de cada sucesor. Cuando un contador llega a cero se puede añadir el curso a la cola. Así, todo curso añadido tiene sus requisitos antes que él. Si quedan cursos pero no hay ninguno disponible, cada restante tiene un requisito dentro del grupo restante: si sigues esos enlaces hacia atrás, acabas repitiendo un curso. Hay un ciclo y no se puede completar todo. La lista parcial también permite encontrar los cursos bloqueados; un curso fuera del ciclo puede quedar bloqueado por depender de él.

```python
from collections import deque


def planificar(n, requisitos):
    siguientes = [[] for _ in range(n)]
    faltan = [0] * n
    for curso, previo in requisitos:
        siguientes[previo].append(curso)
        faltan[curso] += 1
    cola = deque(i for i in range(n) if faltan[i] == 0)
    orden = []
    while cola:
        previo = cola.popleft()
        orden.append(previo)
        for curso in siguientes[previo]:
            faltan[curso] -= 1
            if faltan[curso] == 0:
                cola.append(curso)
    return orden

orden = planificar(3, [(2, 1)])
print(orden, len(orden) == 3)
```

[Recorrido de la solución](../walkthroughs/course-schedule.json)

**Coste:** O(V + E) tiempo y espacio de peor caso, donde V es `n` y E la cantidad de pares. Listas por índice y cola de doble extremo evitan depender de dispersión; el crecimiento de listas se cuenta amortizado.
