# Reglas de negocio y dependencias

Si la regla de un préstamo solo depende de días y multas, puedes escribirla como una función que reciba esos valores. Así la pruebas con datos simples.

El programa que usa la regla puede leer de un archivo, pedir datos a otra función o recibirlos de la consola. Si pasas esa dependencia como argumento, puedes cambiar la fuente sin tocar la regla.

```python
def puede_prestar(dias, tiene_multa):
    return dias <= 7 and not tiene_multa

def evaluar(cargar):
    registro = cargar()
    return puede_prestar(registro["dias"], registro["multa"])

print(evaluar(lambda: {"dias": 5, "multa": False}))
```

[Recorrido paso a paso](../walkthroughs/diseno-pruebas-evolucion-reglas-dependencias.json)

> [!TIP]
> Escribe la decisión para que puedas probarla con datos pequeños, sin preparar un archivo.
