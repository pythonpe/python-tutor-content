# Acumuladores, break y continue

Un acumulador conserva un resultado entre vueltas. Por ejemplo, empieza total en cero y suma cada valor que te interese.

continue salta lo que resta de la vuelta actual. break termina el bucle completo. Puedes usarlos para ignorar un dato o detenerte en la primera coincidencia.

```python
total = 0
for importe in [4, 0, 3]:
    if importe == 0:
        continue
    total += importe
print(total)
```

[Recorrido paso a paso](../walkthroughs/decisiones-repeticion-acumuladores-control.json)

> [!TIP]
> Inicializa el acumulador antes del bucle para conservar lo que ya calculaste.
