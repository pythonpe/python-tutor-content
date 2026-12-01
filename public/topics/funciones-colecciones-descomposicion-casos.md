# Descomposición y casos límite

Quieres saber el promedio de las notas aprobadas de un grupo. Si la nota mínima para aprobar es 11, no puedes promediar toda la lista: primero necesitas quedarte con las notas de 11 en adelante.

Dividir el problema en esas dos tareas se llama **descomponerlo**. `aprobadas()` recorre las notas y agrega a `elegidas` solo las que cumplen `nota >= 11`. `promedio()` recibe una lista, suma las notas con `sum()` y divide entre la cantidad que devuelve `len()`. Si la lista está vacía, devuelve `None`: no hay promedio que calcular y dividir entre cero daría un error.

```python
def aprobadas(notas):
    elegidas = []
    for nota in notas:
        if nota >= 11:
            elegidas.append(nota)
    return elegidas

def promedio(notas):
    if len(notas) == 0:
        return None
    return sum(notas) / len(notas)

notas = [10, 11, 12]
print(promedio(aprobadas(notas)))
```

[Recorrido de las dos funciones](../walkthroughs/funciones-colecciones-descomposicion-casos.json)

En `promedio(aprobadas(notas))`, Python ejecuta primero la llamada de adentro. `aprobadas()` devuelve `[11, 12]`, y esa lista pasa como argumento a `promedio()`. El promedio devuelve `11.5`; recién entonces `print()` lo muestra.

## Elegir qué probar

Antes de ejecutar, anota qué esperas que devuelva cada función. Si un resultado no coincide, sabrás por dónde empezar: revisa primero lo que devuelve `aprobadas()` y luego el cálculo de `promedio()`.

| Notas iniciales | `aprobadas()` devuelve | `promedio()` devuelve |
| --- | --- | --- |
| `[10, 11, 12]` | `[11, 12]` | `11.5` |
| `[10]` | `[]` | `None` |
| `[]` | `[]` | `None` |

El `11` es un **caso límite**: con `>= 11` pasa, pero con `> 11` quedaría fuera. El caso `[10]` comprueba que la lista puede quedar vacía *después* de filtrar, aunque al inicio haya notas. Por separado, puedes comprobar que `promedio([]) is None` da `True`: una lista vacía no es lo mismo que una lista con una nota de valor cero.
