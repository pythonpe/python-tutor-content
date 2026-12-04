# Valores por defecto y estado compartido

Quieres que cada llamada a `guardar()` empiece una lista de tareas, a menos que le pases una lista para seguir agregando tareas. Parece que basta con escribir `pendientes=[]` en la firma. Antes de ejecutar el ejemplo, predice qué mostrará `print()`: ¿una tarea en cada lista o las dos tareas en la misma lista?

```python
def guardar(tarea, pendientes=[]):
    pendientes.append(tarea)
    return pendientes

primera = guardar("leer")
segunda = guardar("escribir")
print(primera, segunda)
```

[Recorrido paso a paso](../walkthroughs/comportamiento-python-argumentos-desempaquetado.json)

Se muestra `['leer', 'escribir'] ['leer', 'escribir']`. Python evalúa `[]` cuando ejecuta `def` y guarda esa lista como valor por defecto. En ese momento todavía no ejecuta el cuerpo: ni `append()` ni `return` se ejecutan al definir la función.

En la primera llamada, como no pasas una lista, `pendientes` se refiere a esa lista vacía. El cuerpo agrega `"leer"` y devuelve la lista; entonces `primera` queda ligada a ella. En la segunda llamada, `pendientes` vuelve a referirse a la misma lista, que ya contiene `"leer"`. Al agregar `"escribir"`, también cambia lo que ves a través de `primera`. Cuando termina la segunda llamada, `primera is segunda` da `True`: son dos nombres para el mismo objeto.

## Una lista nueva cuando no pasas ninguna

Si `None` no es un dato válido para `pendientes`, úsalo como señal para crear una lista. Al ejecutar `def`, el valor por defecto queda fijado en `None`. La lista ahora se crea en el cuerpo, en `pendientes = []`, solo en las llamadas en las que `pendientes is None` (cuando omites la lista o pasas `None` explícitamente).

```python
def guardar(tarea, pendientes=None):
    if pendientes is None:
        pendientes = []
    pendientes.append(tarea)
    return pendientes

primera = guardar("leer")
segunda = guardar("escribir")
print(primera, segunda)
print(primera is segunda)

plan = ["revisar"]
tercera = guardar("enviar", plan)
print(plan)
print(tercera is plan)
```

Las dos llamadas sin lista dan `['leer'] ['escribir']` y la comparación con `is` da `False`. La tercera llamada muestra `['revisar', 'enviar']` y `True`: `pendientes` recibe `plan`, no usa el valor por defecto, y el cuerpo agrega `"enviar"` a la lista que entregaste. Prueba también con `plan = []`: sigue siendo la lista del llamador y `tercera is plan` sigue dando `True`.

Pasar `plan` produce esa misma mutación con cualquiera de las dos firmas. El problema no es modificar una lista que el llamador entregó para agregarle tareas, sino compartir una lista entre llamadas que esperaban empezar de cero.
