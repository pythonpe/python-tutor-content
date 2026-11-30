# Composición, herencia y polimorfismo

Con composición, un objeto usa otro para hacer parte del trabajo. Por ejemplo, un servicio de avisos puede recibir el canal al que enviará cada mensaje.

Con herencia, una clase hija puede especializar una operación de una clase base. Hay polimorfismo cuando dos objetos responden a la misma operación y el código que los llama puede usar cualquiera.

```python
class Canal:
    def enviar(self, mensaje):
        return f"Clase: {mensaje}"

def avisar(canal):
    return canal.enviar("Hay cupos")

print(avisar(Canal()))
```

[Recorrido paso a paso](../walkthroughs/modelado-objetos-tipos-composicion-polimorfismo.json)

> [!TIP]
> Si dos objetos ofrecen la misma operación, prueba que tu función sirve con ambos.
