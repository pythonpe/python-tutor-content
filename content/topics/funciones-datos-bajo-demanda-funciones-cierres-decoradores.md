# Funciones como valores y cierres

Un aviso de clase y otro de taller tienen el mismo formato. En vez de escribir dos funciones casi iguales, llama dos veces a `con_prefijo()` para crear una función para cada tipo de aviso.

Dentro de `con_prefijo()`, `def etiquetar(texto):` crea la función interna sin ejecutar su cuerpo. Fíjate en que `prefijo` no es un parámetro de `etiquetar`: viene de la llamada a `con_prefijo()`. En cambio, `texto` se recibe al llamar a la función interna.

`return etiquetar` devuelve la función como valor, sin llamarla. Si escribieras `return etiquetar("Hoy")`, Python la llamaría en ese momento y devolvería el texto. En el ejemplo, `clase` y `taller` reciben las funciones, no los avisos ya formateados.

```python
def con_prefijo(prefijo):
    def etiquetar(texto):
        return f"{prefijo}: {texto}"
    return etiquetar


def mostrar(formatear, texto):
    aviso = formatear(texto)
    print(aviso)


clase = con_prefijo("Clase")
taller = con_prefijo("Taller")
mostrar(clase, "Hoy")
mostrar(taller, "Hoy")
```

[Recorrido paso a paso](../walkthroughs/funciones-datos-bajo-demanda-funciones-cierres-decoradores.json)

Cuando empiezan las llamadas a `mostrar()`, las dos llamadas a `con_prefijo()` ya terminaron. Aun así, `clase` puede usar el `prefijo` de la primera (`"Clase"`) y `taller` puede usar el de la segunda (`"Taller"`). Una función interna que sigue teniendo acceso a un nombre de su función externa es un **cierre**. Aquí cada llamada crea su propio `prefijo`: crear `taller` no cambia el que usa `clase`.

En `mostrar(clase, "Hoy")`, `clase` va sin paréntesis: el argumento es la función. Dentro de `mostrar()`, `formatear` se refiere a esa misma función. `formatear(texto)` la llama con `"Hoy"` y devuelve `"Clase: Hoy"`. Solo `print(aviso)` lo muestra. La segunda llamada repite los pasos con `taller` y muestra `Taller: Hoy`.

Antes de probarlo, predice qué saldrá si después de los dos avisos añades `mostrar(clase, "Mañana")`. Cambia el texto, pero ¿de qué llamada sigue viniendo el prefijo?
