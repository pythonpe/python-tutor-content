# Dataclasses y objetos de valor

La pantalla de compra y el mapa del teatro representan por separado la butaca B7. Para saber si señalan la misma ubicación, nos importan la fila y el asiento, no si las pantallas comparten una instancia. Esa es la idea de un objeto de valor: lo que representa se reconoce por sus datos.

`@dataclass` es un decorador: se escribe encima de `class` y añade métodos a la clase a partir de los campos anotados. En `Butaca`, las anotaciones `fila: str` y `asiento: int` declaran esos campos, pero no comprueban los tipos al ejecutar el programa. En este ejemplo, el decorador genera `__init__()` para inicializar los campos, `__repr__()` para representar la instancia y `__eq__()` para comparar los campos de dos instancias de `Butaca`. Con `frozen=True`, la instancia recibe sus valores al crearse, pero después no puedes reasignar sus campos con una asignación normal.

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Butaca:
    fila: str
    asiento: int

compra = Butaca("B", 7)
mapa = Butaca("B", 7)
print(compra)
print(compra is mapa, compra == mapa)
```

[Recorrido paso a paso](../walkthroughs/modelado-objetos-tipos-dataclasses-objetos-valor.json)

`Butaca("B", 7)` pasa los argumentos en el orden de los campos: primero `fila`, luego `asiento`. Cada llamada crea una instancia. `print(compra)` muestra `Butaca(fila='B', asiento=7)` gracias a la representación generada. La segunda línea de salida es `False True`: `is` pregunta si los dos nombres apuntan al mismo objeto; `==` compara los campos. Si en la segunda llamada escribes `mapa = Butaca("B", 8)`, la salida cambia a `False False`: siguen siendo dos instancias y ahora difiere `asiento`.

Con `frozen=True` no puedes reasignar un campo de una instancia ya creada. Si añades `compra.asiento = 8` al final del ejemplo, Python lanza `FrozenInstanceError`: no cambia el asiento de `compra`. En cambio, `compra = Butaca("B", 8)` sí funciona: el nombre `compra` pasa a apuntar a una nueva instancia.

Eso no congela el contenido de los campos. Los valores `str` e `int` de `Butaca` ya son inmutables. Para ver qué pasa con una lista, prueba esta otra clase. Antes de ejecutarla, distingue qué línea modifica la lista que ya existe y cuál intenta reemplazarla.

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Entrada:
    etiquetas: list

entrada = Entrada([])
entrada.etiquetas.append("vip")
print(entrada.etiquetas)
entrada.etiquetas = []
```

`append()` modifica la lista que ya está en el campo: `print()` muestra `['vip']`. La última línea intenta reasignar el campo y lanza `FrozenInstanceError`.

Puedes escribir tus propios métodos con `self`, como en una clase sin el decorador. Por ejemplo, este método de `Butaca` comprueba si la instancia está en la fila B:

```python
def esta_en_fila_b(self):
    return self.fila == "B"
```

Si lo añades dentro de `Butaca`, al mismo nivel de sangría que `fila` y `asiento`, `compra.esta_en_fila_b()` devuelve `True` con los datos originales. El decorador no escribe ese cálculo por ti.
