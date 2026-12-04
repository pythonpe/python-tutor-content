# Copias superficiales y profundas

Tienes dos grupos, `["A"]` y `["B"]`, guardados en una lista. Quieres ensayar cambios en una copia sin alterar el original. ¿Es lo mismo agregar un grupo que agregar un integrante al primer grupo?

## Copiar el exterior con `.copy()`

`original.copy()` crea una lista exterior nueva, pero reutiliza sus elementos. Aquí esos elementos son las dos listas internas. Por eso `copia is original` da `False`, mientras que `copia[0] is original[0]` da `True`.

```python
original = [["A"], ["B"]]
copia = original.copy()
copia[0].append("C")
print(original[0])
```

[Recorrido paso a paso](../walkthroughs/comportamiento-python-copias-anidadas.json)

`copia[0].append("C")` cambia la primera lista interna en el lugar. Como ambos exteriores apuntan a esa misma lista, `print(original[0])` muestra `['A', 'C']`.

Ahora parte de los mismos datos y agrega el grupo `["C"]` al **exterior** de la copia:

```python
original = [["A"], ["B"]]
copia = original.copy()
copia.append(["C"])
print(original)
print(copia)
```

`original` muestra `[['A'], ['B']]`; `copia` muestra `[['A'], ['B'], ['C']]`. La diferencia está en qué lista recibe `append()`: antes era `copia[0]`, ahora es `copia`.

## Copiar también las listas internas

Un diccionario también puede ser el contenedor exterior. En este plan, las claves `"tareas"` y `"ajustes"` apuntan a listas. Para ensayar cambios en cualquiera de ellas sin afectar al plan original, importa `deepcopy` del módulo `copy` y llama a `deepcopy(plan)` antes de editar.

```python
from copy import deepcopy

plan = {"tareas": ["leer"], "ajustes": ["rápido"]}
borrador = deepcopy(plan)
borrador["tareas"].append("revisar")
print(plan["tareas"], borrador["tareas"])
print(borrador["ajustes"] is plan["ajustes"])
```

La primera línea muestra `['leer'] ['leer', 'revisar']`. La segunda muestra `False`: la lista de ajustes también es nueva, aunque no la hayas modificado. Para estos diccionarios y listas, una copia profunda separa los contenedores mutables en todos los niveles.

## Copiar solo la rama que vas a cambiar

Si solo quieres separar la lista de tareas y mantener compartidos los ajustes, copia el diccionario con `.copy()`. Antes de agregar la tarea, reemplaza el valor de `"tareas"` en el borrador por una copia de esa lista. Esa lista es la rama que quieres aislar.

```python
plan = {"tareas": ["leer"], "ajustes": ["rápido"]}
borrador = plan.copy()
borrador["tareas"] = plan["tareas"].copy()
borrador["tareas"].append("revisar")
print(plan["tareas"], borrador["tareas"])
print(borrador["ajustes"] is plan["ajustes"])
```

La primera línea vuelve a mostrar `['leer'] ['leer', 'revisar']`, pero la segunda muestra `True`. Si luego agregas un ajuste desde el borrador, ese ajuste también aparecerá en `plan["ajustes"]`. La copia de la rama usa `.copy()`: si las tareas fueran a su vez listas y quisieras modificarlas por dentro, también tendrías que copiar esas listas.
