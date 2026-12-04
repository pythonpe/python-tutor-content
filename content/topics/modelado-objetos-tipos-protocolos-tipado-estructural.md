# Protocolos y tipado estructural

En Composición y polimorfismo, el mismo `Avisador` funcionaba con `CanalPantalla` y con `CanalRegistro`. Guardaba el canal en `self.canal` y le pedía `enviar(texto)`. Si alguien quiere añadir otro canal, ¿cómo sabe qué método debe ofrecer sin leer el cuerpo de `Avisador`?

`class Canal(Protocol)` declara el contrato mínimo: `enviar(self, texto: str) -> str` debe aceptar un texto y devolver otro. Los puntos suspensivos (`...`) indican que aquí solo declaramos la firma; cada canal escribe su propia implementación. Al anotar `canal: Canal` en `__init__`, `Avisador` pide un objeto que cumpla ese contrato. Es **tipado estructural**: para un comprobador de tipos cuenta la firma compatible, no que la clase herede de `Canal`.

```python
from typing import Protocol

class Canal(Protocol):
    def enviar(self, texto: str) -> str: ...

class CanalPantalla:
    def enviar(self, texto: str) -> str:
        return f"Pantalla: {texto}"

class CanalRegistro:
    def enviar(self, texto: str) -> str:
        return f"Registro: {texto}"

class Avisador:
    def __init__(self, canal: Canal) -> None:
        self.canal = canal

    def avisar(self, texto: str) -> str:
        return self.canal.enviar(texto)

canal = CanalRegistro()
avisador = Avisador(canal)
print(avisador.avisar("Hay cupos"))
```

[Recorrido paso a paso](../walkthroughs/modelado-objetos-tipos-protocolos-tipado-estructural.json)

Ninguno de los dos canales hereda de `Canal`. El programa muestra `Registro: Hay cupos`. Si solo cambias `CanalRegistro()` por `CanalPantalla()`, muestra `Pantalla: Hay cupos`: no cambia `Avisador`, cambia el objeto al que delega. Los canales solo preparan texto; quien lo muestra es `print()`.

## Una firma que no encaja

¿Qué pasaría si el nuevo canal también tuviera `enviar()`, pero necesitara un destino? Sustituye las tres últimas líneas del ejemplo, desde `canal = CanalRegistro()`, por este bloque:

```python
class CanalConDestino:
    def enviar(self, texto: str, destino: str) -> str:
        return f"{destino}: {texto}"

avisador = Avisador(CanalConDestino())
print(avisador.avisar("Hay cupos"))
```

- **Al comprobar tipos:** si guardas el programa en `avisos.py`, puedes usar `mypy avisos.py` en una terminal con `mypy` instalado. El comprobador acepta que le pases `CanalRegistro()` o `CanalPantalla()`, pero señala `Avisador(CanalConDestino())`: `enviar()` exige un segundo argumento, `destino`, que no forma parte del contrato. El nombre del método no basta. No necesitas `mypy` para ejecutar el ejemplo en el Tutor.
- **Al ejecutar:** Python sí construye `Avisador(CanalConDestino())`. El fallo llega después: `self.canal.enviar(texto)` lanza `TypeError` porque falta `destino`. La anotación no comprueba ni convierte el argumento al entrar en `__init__`.
