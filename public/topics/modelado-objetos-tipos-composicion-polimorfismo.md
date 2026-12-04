# Composición y polimorfismo

«Hay cupos» puede aparecer como `Pantalla: Hay cupos` o quedar preparado como `Registro: Hay cupos`. En este ejemplo, ambos canales solo devuelven texto: no envían nada a una pantalla real ni escriben un archivo.

Primero creamos el canal y luego se lo pasamos a `Avisador(canal)`. En `__init__`, la instrucción `self.canal = canal` guarda una referencia al mismo objeto; no crea otro canal. Esa relación es composición: el avisador tiene un canal que puede usar sin tener que crearlo él mismo.

Cuando llamamos a `avisador.avisar("Hay cupos")`, `self.canal.enviar(texto)` llama al método del canal guardado y le pasa el mensaje. A eso le llamamos delegar: el canal prepara el texto y `avisar()` devuelve ese mismo resultado. Quien lo muestra es `print()`, no `enviar()`.

```python
class CanalPantalla:
    def enviar(self, texto):
        return f"Pantalla: {texto}"

class CanalRegistro:
    def enviar(self, texto):
        return f"Registro: {texto}"

class Avisador:
    def __init__(self, canal):
        self.canal = canal

    def avisar(self, texto):
        return self.canal.enviar(texto)

canal = CanalPantalla()
avisador = Avisador(canal)
print(avisador.avisar("Hay cupos"))
```

[Recorrido paso a paso](../walkthroughs/modelado-objetos-tipos-composicion-polimorfismo.json)

El escenario **Pantalla** muestra `Pantalla: Hay cupos`. En **Registro**, solo cambia la línea que crea el canal: `canal = CanalRegistro()`. Se ejecuta la misma llamada `self.canal.enviar(texto)`, pero esta vez Python encuentra `enviar()` en el objeto `CanalRegistro` y la salida es `Registro: Hay cupos`. La clase `Avisador` no cambia: para este ejemplo basta con que cada canal tenga un método `enviar()` que reciba el mensaje y devuelva el aviso como texto.

La **composición** explica dónde queda el colaborador: en `self.canal`. El **polimorfismo** explica por qué no hay que reescribir la llamada al cambiar de canal: distintos objetos responden a `enviar(texto)` con su propio comportamiento. La función del ejercicio también puede delegar en distintos canales, aunque los recibe como argumento y no los guarda en un atributo.
