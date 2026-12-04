---
name: author-python-topic
description: Redacta y revisa el texto de temas de Python Tutor.
---

# Escribir un tema de Python Tutor

Usa esta skill para redactar un tema nuevo, reescribir uno existente o revisar un borrador. Escribe en español salvo indicación contraria. La consistencia se evalúa por lo que el estudiante puede entender y hacer, no por la cantidad de párrafos ni por repetir encabezados entre temas.

## 1. Fija el alcance

- Busca el curso y el tema en [`content/direct-index.json`](../../../content/direct-index.json). Lee el Markdown del tema, los temas vecinos relevantes y, si los hay, los ejercicios y recorridos referenciados. Para un tema nuevo, usa sus vecinos para distinguir lo ya enseñado de lo que toca presentar. Si no se define otro nivel y el curso no lo aclara, asume principiante.
- Antes de redactar, fija un objetivo principal observable (leer, predecir, explicar o modificar algo), los conocimientos previos que puedes dar por hechos y los términos que debes mantener estables. No confundas «este tema lo menciona» con «el estudiante ya lo sabe usar».
- En una revisión de prosa, conserva código, salidas, enlaces e IDs salvo que el encargo incluya cambiarlos. Puedes citar en línea un fragmento del ejemplo para enseñarlo antes del bloque completo. Si encuentras un desajuste entre texto, código, recorrido y ejercicios, señala qué falla; no lo ocultes con una reescritura ni amplíes el alcance por tu cuenta.

## 2. Enseña con un ejemplo (`agent-teacher`)

1. Arranca con una situación o una observación concreta que le dé sentido al código. Evita una definición abstracta o una anécdota que no ayude a seguir el ejemplo.
2. Usa el ejemplo ejecutable más pequeño que permita cumplir el objetivo, con nombres que expliquen qué representan. Muéstralo por etapas si el lector necesita entender una instrucción antes de seguir con la siguiente. Cuando el objetivo sea conceptual y no gane nada con código, no lo fuerces.
3. Explica qué hace Python en el paso que cuesta entender y qué resultado puede observar el lector. Si hay un recorrido visual, el texto debe seguir siendo comprensible sin él: explica la regla; deja que el recorrido muestre los cambios de estado sin repetir su narración entera.
4. Si hay una confusión probable, aclárala con el mismo ejemplo. Si hace falta una comprobación adicional, pide predecir o explicar qué pasa al cambiar un solo dato o instrucción y deja que el lector intente responder. Aprovecha los ejercicios existentes si ya cumplen esa función. No impongas un número de líneas, secciones ni preguntas.

## 3. Revisa la precisión (`technical-writing`)

- En la prosa, encierra entre acentos graves los comandos, nombres de archivos, identificadores, funciones, palabras reservadas, operadores y fragmentos que el lector deba reconocer como código: `cuadernos`, `print()`, `if`, `=` y `cuadernos = 2`. Hazlo en cada mención literal, también en títulos, listas y notas. No sustituyas ese formato por comillas ni negrita. Deja en texto normal los conceptos (variable, valor, asignación) y los números que solo describen la situación (dos cuadernos).
- Di quién hace qué: Python evalúa o asigna, `print()` muestra, el estudiante cambia o ejecuta. Si el orden cambia el resultado, nómbralo.
- Presenta cada término técnico necesario la primera vez junto a algo que el lector pueda señalar en el ejemplo. Llama a cada concepto por el mismo nombre en el texto, el recorrido y los ejercicios; no uses sinónimos solo para evitar repeticiones. Si una tarea exige algo no explicado ni previsto como requisito, resuélvelo dentro del alcance o repórtalo.
- Si hay código, ejecuta el ejemplo completo y cualquier variante cuyo resultado afirmes. Indica qué intérprete usaste; verifica con Pyodide si el comportamiento depende del entorno del Tutor. Si no puedes ejecutar algo, no lo des por comprobado.

## 4. Revisa la voz (`humanizer`)

- Lee el borrador como si se lo explicaras a una persona que aprende. Conserva los detalles concretos y el contexto que ayuda. Ajusta el ritmo de las frases sin variar términos técnicos que nombran la misma idea.
- Quita los preámbulos que anuncian la explicación, el énfasis sin contenido y los cierres que repiten el título. Mantén una repetición si permite aplicar una regla a un caso nuevo; mantén un contraste si corrige una confusión probable. No uses un detector de IA ni una lista de palabras prohibidas como criterio de calidad.
- Después de editar, confirma que no cambiaste la regla de Python, los términos, los valores del ejemplo ni su salida. La naturalidad no justifica un cambio de significado.

## Entrega y verificación

- Para un **borrador** o una **revisión**, entrega el Markdown propuesto o los hallazgos en la conversación, sin editar el repositorio. Si te piden **aplicar** el cambio, edita el Markdown fuente referenciado por el índice. Usa [`generate-python-content`](../generate-python-content/SKILL.md) para cambios en catálogo, ejercicios o artefactos; consulta el [contrato vigente](../../../docs/contract.md#connected-direct-topic-index-schema-version-2).
- Antes de presentar un borrador, aplica la [revisión interna del tema](../review-python-tutor-topic/SKILL.md). Comprueba que el primer ejemplo no presupone lo que enseña y que el lector puede explicar el paso principal sin ver el SVG. No incluyas las notas de revisión en el texto para el estudiante.
- Para comparar modelos, usa el [caso de calibración](references/valores-variables.md) con la misma versión de los archivos y el mismo encargo. Compara el resultado por criterios observables, no por coincidencia literal.

Ideas adaptadas de [`agent-teacher`](https://github.com/JackyYang258/agent-teacher/blob/main/SKILL.md), [`technical-writing`](https://github.com/cursor/plugins/blob/main/pstack/skills/technical-writing/SKILL.md) y [`humanizer`](https://github.com/blader/humanizer/blob/main/SKILL.md). No hace falta instalar ni cargar las skills externas.
