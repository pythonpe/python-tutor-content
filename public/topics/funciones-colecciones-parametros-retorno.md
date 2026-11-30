# Parámetros, retorno y alcance

Una función te permite nombrar un cálculo y volver a usarlo. Los parámetros son los nombres que aparecen en su definición. Los argumentos son los valores concretos que le pasas al llamarla.

return le entrega un resultado a quien llamó a la función. print() solo muestra algo. Una variable creada dentro de la función queda en su propio alcance.

```python
def velocidad(distancia, horas):
    resultado = distancia / horas
    return resultado

media = velocidad(60, 2)
print(media)
```

[Recorrido paso a paso](../walkthroughs/funciones-colecciones-parametros-retorno.json)

> [!TIP]
> Devuelve el resultado con return si otro cálculo necesita usarlo.
