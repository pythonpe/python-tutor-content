# Combination Sum

Con piezas de longitud 2 y 3 quieres cubrir exactamente 4 unidades. Puedes usar varias piezas de cada longitud: dos de 2 sirven; si empiezas por 3, queda un hueco de 1 que ninguna pieza cubre. En [Combination Sum](https://leetcode.com/problems/combination-sum/) se buscan todas esas combinaciones con candidatos positivos distintos, sin contar como distintas las permutaciones de las mismas piezas. El ejemplo muestra una sola elección y cómo deshacerla:

```python
camino = [2]
resto = 2
camino.append(2)
print(camino, resto - 2)  # [2, 2] 0
camino.pop()
print(camino, resto)  # [2] 2
```

## Solución recomendada

Ordena los candidatos y lleva tres datos: `camino`, el `resto` por cubrir y el índice `inicio` del primer candidato disponible. Llama con `buscar(i, resto - valor)` para permitir otra copia de `valor`, pero no volver a candidatos anteriores. Si uno supera el resto, los que siguen también: `break` descarta todo ese tramo. Al llegar a cero, guarda una copia: sin ella, `camino.pop()` también cambiaría la combinación guardada. Al volver de cualquier llamada, `camino.pop()` restaura el camino del nivel anterior.

```python
def suma_combinaciones(candidatos, objetivo):
    ordenados = sorted(candidatos)
    camino, resultado = [], []

    def buscar(inicio, resto):
        if resto == 0:
            resultado.append(camino.copy())
            return
        for i in range(inicio, len(ordenados)):
            valor = ordenados[i]
            if valor > resto:
                break
            camino.append(valor)
            buscar(i, resto - valor)
            camino.pop()

    buscar(0, objetivo)
    return resultado

print(suma_combinaciones([2, 3], 4))  # [[2, 2]]
```

[Recorrido de la solución](../walkthroughs/combination-sum.json)

**Por qué funciona.** En cada llamada, la suma del camino más el resto equivale al objetivo. El orden no decreciente da una única secuencia a cada combinación; seguir sus índices nunca infringe la poda, porque ningún sumando de una solución válida supera lo que falta en ese punto. Los candidatos positivos reducen el resto y garantizan que la búsqueda termine.

**Coste.** Sea `n` el número de candidatos, `d` el objetivo dividido entre el menor candidato y redondeado hacia abajo (si no hay candidatos, `d = 0`), y `S` el número total de elementos de las combinaciones devueltas. Hay como máximo `C(n + d, d)` caminos no decrecientes de longitud hasta `d`. Cada iteración válida crea una llamada y se comprueba como máximo un candidato descartado por llamada. Una cota de peor caso es **O(n log n + C(n + d, d) + S)** para objetivo positivo; la poda puede reducir mucho el número de llamadas, pero no se presupone una distribución de entradas. El espacio auxiliar es **O(n + d)** por el ordenamiento, el camino y la pila; el resultado ocupa **O(S)** para objetivo positivo.
