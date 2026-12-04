# Decoradores y envolturas de funciones

`saludar()` devuelve un saludo. Si queremos que el texto quede entre `<` y `>`, podemos dejar intacto su cuerpo y añadir el marco en una **envoltura**. El decorador `enmarcar()` recibe la función original y devuelve esa envoltura. Como en el cierre del tema anterior, la función interna conserva acceso a un nombre de la llamada que la creó: aquí es `funcion`.

## Al definir la función

Al ejecutar la definición de `saludar` con `@enmarcar`, Python crea la función original, se la pasa a `enmarcar()` y guarda la envoltura que recibe bajo el nombre `saludar`. La envoltura queda lista para usar, pero todavía no se ejecuta su cuerpo ni el de la función original.

Para ver el mismo efecto sobre el nombre, quita `@enmarcar` y escribe `saludar = enmarcar(saludar)` justo después del cuerpo de `saludar`, fuera de la definición. A la derecha, `saludar` es la original; cuando se completa la asignación, el nombre se refiere a la envoltura. Usa una forma u otra, no ambas.

Dentro de `enmarcar()` verás otro `@`: `@wraps(funcion)` copia el nombre de la original al preparar la envoltura. Tampoco ejecuta ninguno de sus cuerpos.

```python
from functools import wraps

def enmarcar(funcion):
    @wraps(funcion)
    def envoltura(*args, **kwargs):
        texto = funcion(*args, **kwargs)
        return f"<{texto}>"
    return envoltura

@enmarcar
def saludar(nombre, *, saludo="Hola"):
    return f"{saludo}, {nombre}"

frase = saludar("Ana", saludo="Buenas")
print(frase)
print(saludar.__name__)
```

[Recorrido paso a paso](../walkthroughs/funciones-datos-bajo-demanda-decoradores-envolturas.json)

## Al llamar a `saludar()`

La llamada entra primero en `envoltura`. En su definición, `*args` recoge los argumentos posicionales en una tupla (`("Ana",)`) y `**kwargs` recoge los nombrados en un diccionario (`{"saludo": "Buenas"}`). En `funcion(*args, **kwargs)`, los asteriscos hacen lo contrario: reenvían esos datos como argumentos separados. La original recibe `"Ana"` en `nombre` y `"Buenas"` en `saludo`. El `*` sin nombre en la firma original obliga a pasar `saludo` por nombre si queremos cambiar su valor predeterminado.

La original devuelve `"Buenas, Ana"`. La envoltura guarda ese valor en `texto`, añade el marco y devuelve `"<Buenas, Ana>"`; ese es el valor que se guarda en `frase`. Hasta que se ejecuta `print(frase)`, no se muestra nada.

## Qué cambia con `wraps`

`@wraps(funcion)` copia metadatos de la original a la envoltura, como el nombre que Python guarda en `__name__`. Por eso la segunda línea impresa es `saludar`. Quita solo `@wraps(funcion)` y vuelve a ejecutar: el saludo conserva el marco, pero ahora la segunda línea dice `envoltura`. Reenviar los argumentos y devolver el texto siguen siendo tareas del cuerpo de la envoltura.
