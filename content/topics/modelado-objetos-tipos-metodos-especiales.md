# Métodos especiales y modelo de datos

Una lista de espera agrupa nombres. Nos interesa preguntar cuántas personas hay con `len(espera)`, sin que quien llama tenga que saber dónde se guardan los nombres.

Python define métodos especiales para conectar una clase con operaciones del lenguaje. `__len__` es el que consulta `len()`: debe devolver un entero no negativo. Esta clase toma una copia de los nombres con `list(nombres)` y usa la longitud de esa lista como respuesta.

```python
class ListaEspera:
    def __init__(self, nombres):
        self.nombres = list(nombres)

    def __len__(self):
        return len(self.nombres)

espera = ListaEspera(["Ana", "Luz"])
print(len(espera))
```

[Recorrido paso a paso](../walkthroughs/modelado-objetos-tipos-metodos-especiales.json)

Al evaluar `len(espera)`, Python usa el `__len__` de `ListaEspera`. Dentro del método, `len(self.nombres)` cuenta los elementos de la lista interna, no los de `espera`. El método devuelve `2` a la llamada exterior y solo entonces `print()` lo muestra. Quien usa `espera` no necesita acceder a `espera.nombres` ni llamar a `__len__()` directamente.

Cambia la creación de `espera` por `espera = ListaEspera([])` y deja `print(len(espera))` igual. La salida ahora es `0`: la llamada no cambia, pero la lista interna está vacía. Si el método devolviera el entero `-1`, `len(espera)` daría `ValueError`; si devolviera un número de punto flotante como `2.0`, daría `TypeError`.

**Dato curioso.** Si `ListaEspera` definiera `__str__`, `str(espera)` podría devolver `2 personas en espera`, el mismo texto que mostraría `print(espera)`. Si definiera `__repr__`, `repr(espera)` podría devolver `ListaEspera(['Ana', 'Luz'])`, un texto útil al depurar porque muestra los nombres.
