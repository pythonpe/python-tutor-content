# Comparaciones y operadores lógicos

Una comparación como edad >= 18 devuelve True o False. Une dos condiciones con and cuando deban cumplirse ambas, o con or cuando baste una. Con not puedes invertir el valor de una condición.

Pon nombres como puede_reservar a tus reglas. Así puedes revisar el resultado de una comparación antes de incorporarla a un if.

```python
cupos = 2
inscrito = False
puede_reservar = cupos > 0 and not inscrito
print(puede_reservar)
```

[Recorrido paso a paso](../walkthroughs/decisiones-repeticion-comparaciones-booleanos.json)

> [!TIP]
> Prueba por separado las dos condiciones si el resultado de and u or te sorprende.
