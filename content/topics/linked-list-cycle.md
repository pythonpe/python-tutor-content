# Linked List Cycle

Si un enlace vuelve a un nodo anterior, seguir los enlaces puede no terminar. Dos referencias que viajan a distintas velocidades detectan ese regreso.

## Distinguir nodos que guardan el mismo valor

```python
a = [7, None]
b = [7, None]
print(a[0] == b[0], a is b)
a[1] = b
b[1] = a
print(a[1][1] is a)
```

La primera línea de salida muestra `True False`: los datos coinciden, los objetos no. La última muestra `True`: dos enlaces desde `a` devuelven al mismo objeto. Cada nodo se representa como `[valor, siguiente]`.

## Solución recomendada

```python
def tiene_ciclo(cabeza):
    lento = rapido = cabeza
    while rapido is not None and rapido[1] is not None:
        lento = lento[1]
        rapido = rapido[1][1]
        if lento is rapido:
            return True
    return False

a = [7, None]
b = [7, a]
a[1] = b
print(tiene_ciclo(a))
```

[Recorrido paso a paso](../walkthroughs/linked-list-cycle.json)

Parte con ambas referencias en la cabeza y compara identidad con `is` solo después de moverlas. Si hay un final, `rapido` llega a `None` o no puede completar su próximo salto doble; no hay ciclo. Si hay ciclo, ambos terminan en él. Una vez dentro, en cada vuelta `rapido` gana una posición a `lento` alrededor del ciclo. En un ciclo de `c` nodos, esa distancia circular pasa por cero en a lo sumo `c` vueltas; entonces son el mismo objeto. No se cambian enlaces.

Para `n` nodos distintos alcanzables desde la cabeza, el tiempo es `O(n)` en el peor caso y el espacio auxiliar `Θ(1)` en el peor caso. Si llegas a un nodo con el mismo valor, eso por sí solo no permite terminar.

En las prácticas un diccionario separa la identidad (la clave) del enlace (su valor). Con `{'a': 'b', 'b': 'a'}`, empieza en `'a'`, avanza con `enlaces[actual]` y vuelves a la clave `'a'` en dos pasos. Si guardas claves visitadas en un conjunto, es el segundo paso donde detectas la repetición. Las claves se comparan por igualdad; los nodos mutables del ejemplo, por identidad.

[Problema original en LeetCode](https://leetcode.com/problems/linked-list-cycle/)
