# Pruebas de regresión y refactorización

Dos nombres escritos como `" Ana "` y `"ANA"` deben contar como el mismo nombre. La función ya funciona, pero repite la limpieza: `strip()` quita los espacios de los bordes y `lower()` convierte el texto a minúsculas. Antes de quitar la repetición, comprueba lo que ya funciona.

```python
def mismos_nombres(a, b):
    return a.strip().lower() == b.strip().lower()

def probar_nombres(comparar):
    assert comparar(" Ana ", "ANA") is True
    assert comparar("Ana", "Luis") is False
    assert comparar(" ", "") is True

probar_nombres(mismos_nombres)
print("Pruebas correctas")
```

`probar_nombres()` recibe la función que debe probar. Cada `assert` detiene el bloque con `AssertionError` si su condición no se cumple. El último caso comprueba un borde: un espacio y una cadena vacía producen el mismo texto después de quitar los espacios.

Ahora extrae la limpieza a una función auxiliar. Ejecuta este bloque por separado: lleva las mismas tres pruebas, sin cambiar sus entradas ni sus resultados esperados.

```python
def limpiar_nombre(texto):
    return texto.strip().lower()

def mismos_nombres(a, b):
    return limpiar_nombre(a) == limpiar_nombre(b)

def probar_nombres(comparar):
    assert comparar(" Ana ", "ANA") is True
    assert comparar("Ana", "Luis") is False
    assert comparar(" ", "") is True

probar_nombres(mismos_nombres)
print("Pruebas correctas")
```

Los dos bloques imprimen `Pruebas correctas`. Esto es **refactorizar**: cambia la organización, no lo que devuelve `mismos_nombres()`. Si olvidas `strip()` al extraer la función, la primera y la tercera condición dejan de cumplirse: has introducido una **regresión**, un fallo en algo que ya funcionaba. Si decides que los nombres vacíos ya no deben coincidir, estás cambiando la regla, no refactorizando.

> [!TIP]
> Si una prueba falla después de extraer una función, revisa la entrada y el resultado que antes esperabas. Cambiar el resultado del caso `" "` y `""` a `False` ocultaría que se perdió `strip()`.

## Cuando ya hay un error

Una regla dice que una nota igual al mínimo debe aprobar. La versión defectuosa usa `>` y falla justo en el límite. Primero reproduce ese fallo; después corrige la comparación y conserva la prueba.

```python
import io
import unittest

def cumple_minimo(nota, minimo):
    return nota > minimo

class PruebaMinimo(unittest.TestCase):
    def test_igual_al_minimo(self):
        self.assertTrue(cumple_minimo(11, 11))

    def test_por_debajo(self):
        self.assertFalse(cumple_minimo(10, 11))

def ejecutar_pruebas():
    salida = io.StringIO()
    resultado = unittest.TextTestRunner(stream=salida).run(
        unittest.defaultTestLoader.loadTestsFromTestCase(PruebaMinimo)
    )
    return resultado.wasSuccessful()

print(ejecutar_pruebas())

def cumple_minimo(nota, minimo):
    return nota >= minimo

print(ejecutar_pruebas())
```

[Recorrido paso a paso](../walkthroughs/diseno-pruebas-evolucion-regresion-refactorizacion.json)

El ejecutor de `unittest` recoge el fallo sin detener el ejemplo. `io.StringIO()` guarda el informe en memoria y `wasSuccessful()` devuelve si todas las pruebas pasaron. El primer `print()` muestra `False`: aunque la nota es igual al mínimo, `11 > 11` da `False`. La segunda definición sustituye a la primera. El segundo `print()` muestra `True`: ahora pasa el caso del límite y sigue pasando el de la nota inferior.

Esto es una **corrección**, no una refactorización: para la misma entrada, el resultado sí cambió. Conserva la prueba del límite para detectar si el fallo vuelve. Si encuentras un error con una lista vacía, aplica el mismo orden: escribe la prueba con esa entrada y el resultado acordado, comprueba que falla por la razón esperada y recién entonces corrige el código.
