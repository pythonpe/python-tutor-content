# Herencia y cuándo usarla

El canal de pantalla recibe un texto en `enviar()` y devuelve un aviso que empieza con `Pantalla: `. Quieres una variante que marque el mensaje como urgente sin cambiar cómo se llama al canal ni perder el formato de pantalla. Aquí los canales solo devuelven texto: no escriben en la pantalla ni en un registro.

`class CanalUrgente(CanalPantalla):` declara que `CanalUrgente` es una subclase de `CanalPantalla`. Las dos clases definen `enviar()`. Cuando llamas a `enviar()` sobre una instancia de `CanalUrgente`, Python empieza por el método de la subclase. Se dice que la subclase **redefine** ese método.

```python
class CanalPantalla:
    def enviar(self, texto):
        return f"Pantalla: {texto}"

class CanalUrgente(CanalPantalla):
    def enviar(self, texto):
        return super().enviar(f"URGENTE: {texto}")

canal = CanalUrgente()
print(canal.enviar("Hay cupos"))
```

[Recorrido paso a paso](../walkthroughs/modelado-objetos-tipos-herencia-cuando-usarla.json)

En `super().enviar(f"URGENTE: {texto}")`, Python prepara `URGENTE: Hay cupos`. Con `super()` busca `enviar()` después de `CanalUrgente` en el orden de resolución de métodos del tipo de `self`. En este ejemplo, lo encuentra en `CanalPantalla` y lo llama con el texto marcado. `self` sigue siendo la misma instancia de `CanalUrgente`: no se crea otro canal. El método base añade `Pantalla: ` y devuelve `Pantalla: URGENTE: Hay cupos`. El `return` de la subclase entrega ese mismo resultado a quien hizo la llamada; solo entonces `print()` lo muestra.

Cambia solo `canal = CanalUrgente()` por `canal = CanalPantalla()`: el mismo `print(canal.enviar("Hay cupos"))` muestra `Pantalla: Hay cupos`. Las dos instancias cumplen el mismo **contrato**: para quien espera un aviso de pantalla, basta pasar un texto a `enviar()` y el resultado sigue siendo texto con formato de pantalla. Si el método urgente exigiera un segundo argumento obligatorio, esa misma llamada fallaría con `TypeError`. Y si el método imprimiera en lugar de devolver, quien llama recibiría `None` en lugar del aviso.

## Si la urgencia no es solo para la pantalla

La subclase sirve cuando la variante sigue siendo un canal de pantalla. Ahora supón que también quieres marcar como urgente lo que va al registro. La marca ya no pertenece a un solo tipo de canal. Con **composición**, un objeto añade `URGENTE: ` y deja que el canal que guarda en `self.canal` decida el formato final. Aquí sí hay dos objetos: el que marca la urgencia y el canal que recibe el mensaje marcado.

```python
class CanalPantalla:
    def enviar(self, texto):
        return f"Pantalla: {texto}"

class CanalRegistro:
    def enviar(self, texto):
        return f"Registro: {texto}"

class CanalConUrgencia:
    def __init__(self, canal):
        self.canal = canal

    def enviar(self, texto):
        return self.canal.enviar(f"URGENTE: {texto}")

canal = CanalConUrgencia(CanalPantalla())
print(canal.enviar("Hay cupos"))
```

El resultado vuelve a ser `Pantalla: URGENTE: Hay cupos`. Cambia solo el colaborador: `canal = CanalConUrgencia(CanalRegistro())`. Ahora obtienes `Registro: URGENTE: Hay cupos` sin cambiar `CanalConUrgencia` ni crear una subclase para el registro.
