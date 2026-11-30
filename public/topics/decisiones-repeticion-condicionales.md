# Condicionales con if, elif y else

Usa if para hacer una pregunta. Si se cumple, Python ejecuta su bloque indentado. Con elif puedes revisar otra condición si las anteriores dieron falso. El bloque else cubre el caso que queda.

El orden importa. Para clasificar una nota, empieza por el umbral más alto si ambas reglas usan >=.

```python
nota = 16
if nota >= 16:
    nivel = "alto"
elif nota >= 11:
    nivel = "aprobado"
else:
    nivel = "practicar"
print(nivel)
```

[Recorrido paso a paso](../walkthroughs/decisiones-repeticion-condicionales.json)

> [!TIP]
> Prueba un valor justo en el límite y otro inmediatamente debajo.
