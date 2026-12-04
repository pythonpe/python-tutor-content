# Reglas de negocio y dependencias

En una biblioteca se puede prestar un libro por **hasta siete días**, siempre que la persona no tenga una multa pendiente. Esa es la **regla de negocio**: dice cuándo se acepta un préstamo, no de dónde vienen los datos. En este ejemplo, la duración solicitada ya es un número entero positivo y el estado de la multa es un booleano.

`puede_prestar()` aplica la regla con dos valores: la duración y si hay una multa. `evaluar()` recibe otra función en el parámetro `cargar`. Esa función es su **dependencia**: `evaluar()` la necesita para obtener un diccionario con las claves `"dias"` y `"multa"`, pero no necesita saber dónde se guardan los datos.

## Cambiar la fuente sin cambiar la regla

En `evaluar(cargar_siete)`, el nombre `cargar_siete` va sin paréntesis: pasas la función, no el diccionario. Los paréntesis aparecen dentro de `evaluar()`, en `cargar()`: ahí se llama a la función recibida una sola vez. Las dos fuentes del ejemplo entregan datos preparados en memoria.

```python
def puede_prestar(dias, tiene_multa):
    return dias <= 7 and not tiene_multa

def evaluar(cargar):
    registro = cargar()
    return puede_prestar(registro["dias"], registro["multa"])

def cargar_siete():
    return {"dias": 7, "multa": False}

def cargar_ocho():
    return {"dias": 8, "multa": False}

print(evaluar(cargar_siete))
```

[Recorrido paso a paso](../walkthroughs/diseno-pruebas-evolucion-reglas-dependencias.json)

Con `cargar_siete`, se muestra `True`: siete días están dentro del máximo y no hay multa. Si pasas `cargar_ocho` en la última línea, se muestra `False`. Cambió la función que entrega el registro y, con ella, la duración solicitada; la regla no cambió. Para separar ambos cambios, prueba otra versión del bloque: usa `print(evaluar(cargar_ocho))` y haz que `cargar_ocho()` devuelva el mismo diccionario que `cargar_siete()`. Se vuelve a mostrar `True` aunque ahora se llame a otra función.

> [!TIP]
> Si quieres comprobar solo la regla, llama a `puede_prestar()` con los valores directamente. Usa `evaluar()` cuando quieras comprobar también que se llama a la fuente y se toman los campos correctos del registro.

## Comprobar la regla sin cargar datos

Antes de ejecutar el bloque, predice qué pasa con siete días y una multa: ¿basta con cumplir el máximo para que se acepte el préstamo? Comprueba tu respuesta con las cuatro combinaciones. Al comparar las dos llamadas con siete días, solo cambia la multa; al comparar siete y ocho sin multa, solo cambia la duración.

```python
def puede_prestar(dias, tiene_multa):
    return dias <= 7 and not tiene_multa

print(puede_prestar(7, False))  # True: cumple las dos condiciones
print(puede_prestar(7, True))   # False: tiene multa
print(puede_prestar(8, False))  # False: supera el máximo
print(puede_prestar(8, True))   # False: supera el máximo y tiene multa
```

Con ocho días, `dias <= 7` ya da `False`. Python no necesita evaluar `not tiene_multa` para resolver el `and`: la regla rechaza la solicitud aunque no haya multa.
