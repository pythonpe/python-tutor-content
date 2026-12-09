# Jump Game

Recorres una fila de plataformas. Empiezas en la primera y el número no negativo de cada plataforma indica cuánto puedes saltar **como máximo** hacia la derecha. La fila no está vacía. ¿Bastan esos saltos para alcanzar la última? [Problema original en LeetCode](https://leetcode.com/problems/jump-game/).

```python
saltos = [2, 0, 1, 1, 0]
ruta = [0, 2, 3, 4]
print(all(1 <= b - a <= saltos[a] for a, b in zip(ruta, ruta[1:])))
```

`zip(ruta, ruta[1:])` empareja cada posición con la siguiente. `all()` comprueba que cada distancia sea positiva y no supere el salto permitido. Esta ruta evita el cero del índice 1, pero comprobar una ruta conocida no nos dice cómo decidir si existe una.

## Solución: guardar la frontera

`frontera` guarda el índice más lejano al que puedes llegar con los orígenes ya procesados. No es la posición de un viajero. Todos los índices desde cero hasta la frontera (dentro de la lista) son alcanzables: al procesar un origen alcanzable `i`, puedes elegir cualquier distancia hasta `salto`. Los nuevos destinos forman un tramo que empieza justo después de `i`. Si supera la frontera previa, se une al tramo alcanzable sin dejar huecos.

Si `i > frontera`, ningún origen ya procesado puede alcanzar `i` y tampoco se puede llegar más lejos: ningún salto desde esos orígenes atraviesa el hueco. No leas el valor de `salto` como una oportunidad de extender desde ese índice. Si `frontera >= meta`, puedes alcanzar la meta con un salto más corto si hace falta. Una plataforma con cero no detiene el avance si la frontera ya alcanza plataformas posteriores.

Con `n = len(saltos)`, el peor caso toma Θ(n) tiempo y Θ(1) espacio auxiliar: cada índice se procesa como máximo una vez y solo se guardan unos pocos enteros. Un éxito o un bloqueo temprano puede terminar antes. No hay un supuesto probabilístico; se cuenta cada operación con enteros de tamaño acotado como constante.

```python
def llega_al_final(saltos):
    frontera = 0
    meta = len(saltos) - 1
    for i, salto in enumerate(saltos):
        if i > frontera:
            return False
        frontera = max(frontera, i + salto)
        if frontera >= meta:
            return True
    return False

print(llega_al_final([2, 0, 1, 1, 0]))
```

[Recorrido paso a paso](../walkthroughs/jump-game.json)

## Alternativa: marcar cada destino

La tabla deja explícito qué posiciones alcanzó el algoritmo. Es útil para ver la diferencia entre un origen posible y uno que nunca debes procesar. El precio es Θ(n) espacio auxiliar y Θ(n²) tiempo en el peor caso: desde cada uno de los `n` orígenes se pueden volver a marcar hasta `n−1` destinos. No se necesita recorrer saltos que saldrían del tablero.

Los ejercicios cambian qué posiciones cuentan como destinos. Si una plataforma está cerrada, puedes pasar sobre ella pero no usarla como origen. Si hay varias metas y todas las posiciones hasta la frontera son alcanzables, la primera meta por índice es la primera marca que encuentras al avanzar, no la más cercana en número de saltos.

```python
def llega_marcando(saltos):
    alcanzable = [False] * len(saltos)
    alcanzable[0] = True
    for i, salto in enumerate(saltos):
        if alcanzable[i]:
            limite = min(i + salto, len(saltos) - 1)
            for destino in range(i + 1, limite + 1):
                alcanzable[destino] = True
    return alcanzable[-1]

print(llega_marcando([2, 0, 1, 1, 0]))
```
