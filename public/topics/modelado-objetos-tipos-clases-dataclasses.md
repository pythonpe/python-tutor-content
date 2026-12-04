# Clases e instancias

El equipo azul anota tres puntos. ¿Por qué el marcador del equipo verde se queda en cero si ambos usan el mismo código para sumar?

`class Marcador:` define la **clase**: una sola definición para todos los marcadores. Cada llamada a `Marcador()` crea un objeto distinto, una **instancia** de esa clase. Los nombres `azul` y `verde` se refieren a dos instancias.

Un **método** es una función definida en la clase que, en este ejemplo, trabaja con una instancia. Al crear cada marcador, Python llama a `__init__()` con la instancia nueva como primer argumento. Por convención, ese parámetro se llama `self`. La asignación `self.puntos = 0` guarda el cero en el **atributo** `puntos` de esa instancia. Así, `azul.puntos` y `verde.puntos` consultan valores de objetos distintos.

```python
class Marcador:
    def __init__(self):
        self.puntos = 0

    def sumar(self, cantidad):
        self.puntos += cantidad

azul = Marcador()
verde = Marcador()
azul.sumar(3)
print(azul.puntos, verde.puntos)
```

[Recorrido paso a paso](../walkthroughs/modelado-objetos-tipos-clases-dataclasses.json)

En `azul.sumar(3)`, el nombre antes del punto indica qué instancia recibe la llamada. Python pasa el objeto al que se refiere `azul` como `self` y el valor `3` como `cantidad`. Dentro de `sumar()`, `self.puntos += cantidad` lee el puntaje que ya tenía ese marcador, le suma la cantidad y guarda el resultado en el mismo atributo. No crea otro marcador ni modifica el verde.

`print(azul.puntos, verde.puntos)` muestra `3 0`. Si añades `verde.sumar(2)` antes de imprimir, ahora `self` se refiere al marcador verde durante esa llamada y la salida pasa a `3 2`.
