# Anotaciones de tipos y contratos

Una anotación documenta el tipo que esperas. En buscar(nombre: str) -> int | None, la función recibe una cadena y promete un entero o None. El código que llama debe tener en cuenta ambos resultados.

Python permite ejecutar una función aunque la llamada no coincida con las anotaciones. Si una entrada llega desde un archivo o un usuario, puedes agregar validación explícita.

```python
def buscar(notas: dict[str, int], nombre: str) -> int | None:
    return notas.get(nombre)

print(buscar({"Ana": 18}, "Ana"))
print(buscar({"Ana": 18}, "Luz"))
```

[Recorrido paso a paso](../walkthroughs/modelado-objetos-tipos-tipos-contratos.json)

> [!TIP]
> Usa anotaciones para comunicar el contrato y validación para comprobar entradas reales.
