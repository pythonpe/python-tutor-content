# Escribir y ejecutar pruebas unitarias

Queda un asiento si hay cuatro reservas para cinco plazas, pero no si ya hay cinco. Una prueba unitaria comprueba esa regla sin arrancar el sistema de reservas entero.

Cada método cuyo nombre empieza por `test_` en `PruebaCupos` es una prueba. `assertTrue()` y `assertFalse()` comprueban si el resultado es verdadero o falso; `assertEqual(obtenido, esperado)` compara dos valores y muestra la diferencia si no coinciden. `with self.assertRaises(ValueError):` comprueba que la llamada dentro del bloque lance `ValueError`; si no lo lanza, la prueba falla.

```python
import io
import unittest

def hay_cupo(reservados, capacidad):
    if reservados < 0 or capacidad < 0:
        raise ValueError("Los valores no pueden ser negativos")
    return reservados < capacidad

class PruebaCupos(unittest.TestCase):
    def test_caso_normal(self):
        self.assertTrue(hay_cupo(2, 5))

    def test_ultimo_cupo(self):
        self.assertTrue(hay_cupo(4, 5))

    def test_sistema_lleno(self):
        self.assertFalse(hay_cupo(5, 5))

    def test_entrada_invalida(self):
        with self.assertRaises(ValueError):
            hay_cupo(-1, 5)

def ejecutar(pruebas):
    salida = io.StringIO()
    resultado = unittest.TextTestRunner(stream=salida, verbosity=0).run(
        unittest.defaultTestLoader.loadTestsFromTestCase(pruebas)
    )
    print("Pruebas:", resultado.testsRun)
    if not resultado.wasSuccessful():
        print(salida.getvalue().strip())
    print("Correctas:", resultado.wasSuccessful())

if __name__ == "__main__":
    ejecutar(PruebaCupos)
```

[Recorrido paso a paso](../walkthroughs/diseno-pruebas-evolucion-unittest-dobles.json)

`loadTestsFromTestCase()` reúne los métodos de prueba y `TextTestRunner.run()` los ejecuta. El recorrido agrupa los casos para comparar entradas; no representa el orden en que el ejecutor llama a los métodos. El informe queda en `salida`. Si alguna aserción falla, el ejemplo lo imprime. La condición `if __name__ == "__main__":` hace que ese resumen se ejecute al lanzar el archivo directamente, pero no cuando `unittest` lo importa. Con la regla correcta muestra `Pruebas: 4` y `Correctas: True`.

En tu equipo, guarda el bloque anterior como `test_cupos.py`. Desde esa carpeta ejecuta `python3 -m unittest -v test_cupos.PruebaCupos`: el comando ejecuta la clase indicada y muestra `OK` si pasan sus cuatro pruebas. En cambio, `python3 test_cupos.py` ejecuta el bloque tal como está, con su resumen de dos líneas.


Cambia temporalmente solo la comparación del `return` de `<` a `<=`. Con cinco reservas y cinco plazas, `hay_cupo(5, 5)` ahora devuelve `True`, pero `test_sistema_lleno` espera `False`. El informe identifica ese método, muestra `AssertionError: True is not false` y termina con `FAILED (failures=1)` si usas `unittest` desde la terminal. Si ejecutas el bloque, también verás `Correctas: False`. Restaura `<` y comprueba que vuelven a pasar las cuatro pruebas.

> [!TIP]
> Prueba el límite y su vecino: tanto `<` como `<=` aceptan cuatro reservas de cinco, así que solo probar ese caso dejaría pasar el error.

## Aislar un colaborador

Si el programa consulta cuántas reservas hay, no necesitas abrir una base de datos para comprobar la decisión. `admite_reserva()` recibe la función de consulta como argumento y la llama cuando necesita el recuento. En la prueba le pasamos `contar_reservas_de_prueba`, un **doble de prueba** que devuelve un valor fijo. Pasamos el nombre sin paréntesis: queremos entregar la función, no el resultado de llamarla.

```python
import unittest

def admite_reserva(capacidad, contar_reservas):
    reservados = contar_reservas()
    return reservados < capacidad

def contar_reservas_de_prueba():
    return 5

class PruebaReserva(unittest.TestCase):
    def test_sin_cupo(self):
        obtenido = admite_reserva(5, contar_reservas_de_prueba)
        self.assertEqual(obtenido, False)

pruebas = unittest.defaultTestLoader.loadTestsFromTestCase(PruebaReserva)
resultado = unittest.TextTestRunner().run(pruebas)
print("Correctas:", resultado.wasSuccessful())
```

La prueba pasa porque la consulta simulada devuelve cinco y el resultado obtenido es `False`. Si el doble devuelve cuatro, la decisión cambia a `True` y esa misma aserción falla. Esto comprueba la decisión de `admite_reserva()` en aislamiento; no comprueba si la consulta real funciona. Una prueba de integración podría ejecutar los dos componentes reales juntos con una base de datos de prueba.