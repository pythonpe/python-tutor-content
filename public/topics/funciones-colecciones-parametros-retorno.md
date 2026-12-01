# Parámetros, retorno y alcance

Si quieres calcular la velocidad media de varios viajes, puedes escribir la división una sola vez y darle un nombre. Así reutilizas el cálculo con una distancia y una duración distintas en cada llamada.

```python
def velocidad(distancia, horas):
    resultado = distancia / horas
    return resultado

media = velocidad(60, 2)
print(media)
```

[Recorrido paso a paso](../walkthroughs/funciones-colecciones-parametros-retorno.json)

## Definir la función y llamarla

`def velocidad(distancia, horas):` define la función. Las líneas con sangría forman su cuerpo: Python las ejecuta al llamar a `velocidad`, no al definirla.

`distancia` y `horas` son los **parámetros**: los nombres que aparecen en la definición. En la llamada `velocidad(60, 2)`, `60` y `2` son los **argumentos**. Por su posición, `60` le corresponde a `distancia` y `2` a `horas`. Dentro de esa llamada, `distancia / horas` da `30.0`, y ese valor se asigna a `resultado`.

## Devolver un valor no es mostrarlo

`return resultado` termina la llamada y devuelve el valor `30.0`. Entonces, en `media = velocidad(60, 2)`, Python asigna el valor devuelto a `media`. Hasta ese punto no aparece nada en pantalla. La línea siguiente, `print(media)`, muestra `30.0`.

¿Qué verías si cambiaras solo `return resultado` por `print(resultado)`? Al ejecutar esa variante, la función muestra `30.0` desde dentro. Como llega al final sin un `return`, devuelve `None`. Ahora `media` vale `None`, y el `print(media)` de afuera muestra `None` en la siguiente línea.

## Qué nombres quedan dentro de la función

Los parámetros y el nombre `resultado` son **locales** a la llamada. `return resultado` devuelve el valor, no hace que el nombre `resultado` esté disponible afuera. Por eso puedes usar `media` después de la llamada, pero agregar `print(resultado)` al final del ejemplo produce un `NameError`: ese nombre no está definido ahí.

Si ya hay un nombre igual afuera, la asignación local no lo cambia. Por ejemplo, si afuera `total` vale `5` y dentro de una función ejecutas `total = 10`, el `total` de afuera sigue valiendo `5`. Para quedarse con el `10`, el código de afuera puede guardar el valor que devuelve la llamada.
