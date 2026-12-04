---
name: review-python-tutor-topic
description: Revisa la alineación de texto, código, ejercicios y SVG.
---

# Revisión interna de un tema de Python Tutor

## Cuándo usarla

Úsala al diagnosticar un tema y como control obligatorio antes de presentar un borrador nuevo o revisado. El diagnóstico no autoriza editar; un borrador aprobado no autoriza publicar. Esta skill define qué verificar, no impone una plantilla al texto que lee el alumno.

## 1. Define el encargo de revisión

- Ubica ruta, curso y tema por ID en [`content/direct-index.json`](../../../content/direct-index.json). Lee el Markdown, los ejercicios, el JSON del recorrido y el SVG que realmente usa. Consulta temas vecinos si alegas un prerrequisito. Aplica el [contrato v2](../../../docs/contract.md#connected-direct-topic-index-schema-version-2), no los campos heredados.
- Escribe en una frase qué podrá **hacer, predecir o explicar** el alumno. Identifica su nivel y conocimientos previos. Para público joven, prefiere una situación fácil de entender por sí sola; no fuerces una historia común entre temas. Mantén los términos técnicos estables.
- Haz una pasada separada de la redacción. Si hay otro revisor disponible, entrégale versión, público, objetivo, alcance y archivos, sin la defensa del autor ni respuestas esperadas de la revisión. Si revisas tu propio trabajo, declara que es autorrevisión. Empieza por el primer lugar donde el alumno tendría que adivinar algo; cita la línea, ejercicio o estado y explica la consecuencia.

## 2. Comprueba la coherencia del tema

| Control | Evidencia mínima |
| --- | --- |
| **Explicación y ejemplo** | Ejecuta el bloque exacto y las variantes que afirmas; distingue estado intermedio, valor devuelto y texto mostrado. Si una línea nueva es indispensable, muéstrala antes de pedir que el lector la use. Si la lección menciona la interfaz, archivos virtuales o un comportamiento dependiente del entorno, compruébalo en el Tutor y di si usaste el worker o los controles de la app. |
| **Ejercicios y objetivo** | Para cada habilidad que el enunciado exige, localiza el ejemplo, pasaje o prerrequisito que la prepara. Ejecuta contra el validador una solución de referencia y un error plausible; si se exige una técnica, prueba también el atajo que obtiene la salida correcta sin emplearla. Varía entradas o prueba límites si un literal o una sola rama puede aprobar. Si solo se comprueba el resultado, dilo; una pista no sustituye una comprobación. Para opción múltiple, verifica la respuesta y la diferencia que distingue los distractores. |
| **Código, estado y recorrido** | Para cada escenario, cruza `step.line` con la instrucción exacta del bloque vinculado, el estado visible y la salida real en ese momento. Una línea válida puede ser la incorrecta. La imagen debe responder una pregunta sobre el mecanismo; cambiar el estado de un mismo objeto no debería parecer crear otro. Sigue la [skill SVG](../author-svg-walkthrough/SKILL.md) para el renderizado y las capturas. |
| **Contrato y alcance** | Comprueba fuentes, rutas, IDs y catálogo generado con los comandos vigentes (`npm run build`, `npm run check`, `npm test` según el cambio). Trabaja en una copia aislada si todavía es borrador. Si se traslada un ejercicio, conserva su ID y prueba la aprobación previa con un perfil desechable si afirmas continuidad. No edites `public/` a mano, cambies objetivos ajenos ni arrastres modificaciones de otros temas. |

Usa la [skill de texto](../author-python-topic/SKILL.md) para redactar y la [skill de contenido](../generate-python-content/SKILL.md) para ejercicios e índice. Aplica los controles a lo modificado y a sus dependencias; declara qué no se probó. Pasar el contrato estructural no demuestra que el contenido enseñe lo que promete.

## 3. Decide si está listo para revisión humana

1. **Bloqueante:** resultado falso, salto que impide resolver el ejercicio, atajo aceptado que contradice la habilidad evaluada, gráfico que muestra otro estado, fallo de visor o verificación obligatoria que falta. Corrige dentro del alcance autorizado y repite la prueba; si no puedes resolverlo, entrega el bloqueo, no un borrador marcado como listo.
2. **Decisión editorial:** hay dos alternativas válidas (por ejemplo, si una situación es más familiar para el público). Describe la diferencia que verá el alumno y recomienda una. No delegues en el revisor humano tareas de comprobación que puedas resolver tú.
3. Entrega **versión revisada, objetivo, evidencia y decisiones pendientes**. Si cambió un SVG, muestra las capturas de la versión exacta. Si cambian el contenido o el recorrido después de mostrarlos, vuelve a verificar y presenta la versión nueva. Respeta por separado la decisión de aplicar, previsualizar y publicar; conserva las aprobaciones humanas acordadas.

Para calibrar la revisión, usa [los casos históricos y el protocolo de piloto](references/calibracion.md).
