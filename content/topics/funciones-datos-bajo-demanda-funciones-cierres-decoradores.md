# Funciones, cierres y decoradores

Puedes guardar una función en una variable, pasarla a otra o devolverla. Una función interna recuerda los nombres de su alcance exterior que usa. A eso le llamamos un cierre.

Un decorador recibe una función y devuelve un reemplazo, normalmente una función que hace algo antes o después de llamarla. Con @decorar sobre la definición aplicas ese reemplazo al mismo nombre.

```python
def con_prefijo(prefijo):
    def etiquetar(texto):
        return f"{prefijo}: {texto}"
    return etiquetar

aviso = con_prefijo("Clase")
print(aviso("Hoy"))
```

[Recorrido paso a paso](../walkthroughs/funciones-datos-bajo-demanda-funciones-cierres-decoradores.json)

> [!TIP]
> Piensa qué sabe una función al crearla y qué datos le pasas al llamarla más tarde.
