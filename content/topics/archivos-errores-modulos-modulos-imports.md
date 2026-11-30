# Módulos e imports

Un módulo reúne nombres que puedes reutilizar. Con import statistics puedes llamar statistics.mean(). El nombre del módulo hace visible de dónde viene la función.

Cuando tengas código propio en otro archivo, también puedes importarlo como módulo. Una condición con __name__ == "__main__" sirve para dejar las llamadas de demostración fuera de lo que se ejecuta al importar el archivo.

```python
import statistics

puntajes = [10, 18, 14]
centro = statistics.median(puntajes)
print(centro)
```

[Recorrido paso a paso](../walkthroughs/archivos-errores-modulos-modulos-imports.json)

> [!TIP]
> Al leer modulo.funcion(), identifica primero el módulo y luego la función que se está usando.
