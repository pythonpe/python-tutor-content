# Diccionarios

Tu clase vota por una actividad para el recreo. Quieres guardar cuántos votos recibió cada actividad. Un diccionario te permite buscar ese número por el nombre de la actividad, sin recordar en qué posición lo guardaste.

```python
votos = {"baile": 2, "ajedrez": 1}
print(votos["baile"])
votos["baile"] = 3
print(votos["baile"])
```

En `"baile": 2`, `"baile"` es la **clave** y `2` es el **valor** asociado. `votos["baile"]` consulta por clave y el primer `print()` muestra `2`. Al asignar `3` a esa misma clave, reemplazas su valor: el segundo `print()` muestra `3`. Si asignas a una clave nueva, como en `votos["dibujo"] = 1`, agregas una entrada.

Si `"dibujo"` todavía no es una clave, `votos["dibujo"]` produce `KeyError`. En cambio, `votos.get("dibujo", 0)` devuelve `0` sin agregar la clave. Si la clave existe, `get()` devuelve el valor guardado.

## Contar los votos desde cero

```python
votos = {}
for actividad in ["baile", "ajedrez", "baile"]:
    anteriores = votos.get(actividad, 0)
    votos[actividad] = anteriores + 1
print(votos["baile"])
```

[Recorrido del conteo](../walkthroughs/funciones-colecciones-diccionarios-conjuntos.json)

El diccionario empieza vacío. El primer voto por `"baile"` no tiene un conteo previo: `get()` devuelve `0`, y la asignación guarda `1`. El segundo voto por `"baile"` encuentra el `1` guardado y lo reemplaza por `2`. Por eso se imprime `2`. El voto por `"ajedrez"` tiene su propia entrada y no se modifica al contar el segundo voto por `"baile"`.
