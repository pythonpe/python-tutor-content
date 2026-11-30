# Clases y dataclasses

Una clase dice qué datos tiene un objeto y qué operaciones ofrece. Cada instancia guarda su propio estado. Dentro de un método, self apunta a la instancia que recibió la llamada.

Una dataclass puede generar métodos comunes a partir de los campos anotados. Sirve para describir registros y también puede tener métodos que calculen o cambien algo.

```python
from dataclasses import dataclass

@dataclass
class Curso:
    nombre: str
    creditos: int

    def carga(self):
        return self.creditos * 2

curso = Curso("Python", 3)
print(curso.carga())
```

[Recorrido paso a paso](../walkthroughs/modelado-objetos-tipos-clases-dataclasses.json)

> [!TIP]
> Pregúntate qué sabe cada objeto y qué acción tiene sentido pedirle.
