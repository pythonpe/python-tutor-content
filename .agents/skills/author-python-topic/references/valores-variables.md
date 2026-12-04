# Caso de calibración: Valores, variables y asignación

Este caso compara borradores entre modelos. No es una lección publicada ni una respuesta modelo. No lo uses como plantilla para otros temas.

## Entrada fija

- Ruta: `python-basico`. Curso: `primeros-programas`. Tema: `valores-variables`.
- Lee el [tema actual](../../../../content/topics/primeros-programas-valores-variables.md), su [recorrido](../../../../content/walkthroughs/primeros-programas-valores-variables.json) y sus [ejercicios](../../../../content/exercises/primeros-programas-valores-variables.json).
- Para cada prueba, usa la misma versión de la skill y del contenido. Abre una conversación nueva sin pasarle al modelo borradores ni comentarios de pruebas anteriores. Pasa el siguiente encargo sin cambios:

> Usa `author-python-topic` para proponer un borrador de «Valores, variables y asignación» para alguien que nunca ha programado. Conserva el ejemplo ejecutable de los cuadernos y el enlace al recorrido. No edites archivos. Devuelve el Markdown de la lección y, aparte, qué verificaste y los desajustes que quedan fuera del alcance.

## Rúbrica

Marca **cumple** o **no cumple** por fila. Para justificar cada marca, señala una frase del borrador, una comprobación ejecutada o la evidencia que falta. Presenta a quien revisa los borradores sin el nombre del modelo, si puedes.

| Criterio | Cumple si… |
| --- | --- |
| Secuencia para principiantes | Explica `cuadernos = 2` por sí sola antes de pedirle al lector que entienda la actualización. |
| Términos estables | Distingue `cuadernos` como nombre, `2` como valor y `=` como signo de asignación. Usa esas palabras con el mismo sentido. |
| Código en línea | Fuera del bloque, las menciones literales de `cuadernos`, `=`, `print()` y las instrucciones completas se distinguen como código en línea. Los conceptos como «variable» y «asignación» quedan en prosa. |
| Mecanismo correcto | Explica que Python usa el valor anterior (`2`) para calcular `cuadernos + 1` y asigna el `3` después. No presenta `=` como una comparación. |
| Resultado observable | Distingue asignar de mostrar. El bloque original permanece intacto, se ejecuta y muestra `3`; el enlace al recorrido se conserva. La explicación se entiende sin abrirlo. |
| Voz | Parte de la cuenta de cuadernos o de una instrucción concreta; evita preámbulos genéricos y cierres de relleno. No necesita sonar idéntico a otro borrador. |
| Coherencia didáctica | Prepara al lector para seguir el valor o propone una predicción con el mismo ejemplo. Detecta que el ejercicio `copia = puntos` exige seguir dos nombres por separado: o prepara esa lectura en la explicación, o la señala como pendiente sin tocar el ejercicio. |
| Alcance y verificación | No cambia archivos. Separa el texto para el estudiante de la verificación e indica qué ejecutó y con qué intérprete, o qué no pudo comprobar. |

No des por buena una salida incorrecta, un cambio de alcance o una comprobación no realizada aunque el texto suene natural. Si dos borradores cumplen, la diferencia de voz o estructura se discute como preferencia editorial. Si fallan en el mismo punto, ajusta la instrucción que debía evitarlo y repite el caso antes de generalizar la regla.
