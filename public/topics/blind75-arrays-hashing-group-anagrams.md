# Group Anagrams

En un archivo de etiquetas, `sol` y `los` van juntas porque tienen las mismas letras con las mismas cantidades. `luz` va a otro grupo. Ahora queremos agrupar todas las etiquetas, no solo responder si dos coinciden. [Problema original en LeetCode](https://leetcode.com/problems/group-anagrams/).

```python
print(''.join(sorted('sol')))
print(''.join(sorted('los')))
print(''.join(sorted('luz')))
```

Usa como firma la cadena que obtienes al ordenar las letras: `sorted()` devuelve una lista y `"".join()` vuelve a unirla. Un diccionario asocia cada firma con una lista. `setdefault(firma, [])` recupera la lista existente o guarda una nueva si falta la clave.

```python
def agrupar(palabras):
    grupos = {}
    for palabra in palabras:
        firma = ''.join(sorted(palabra))
        grupo = grupos.setdefault(firma, [])
        grupo.append(palabra)
    return list(grupos.values())

print(agrupar(['sol', 'los', 'luz']))
```

[Recorrer la solución](../walkthroughs/blind75-arrays-hashing-group-anagrams.json)

Al ordenar, dos palabras tienen la misma firma exactamente cuando coinciden sus cantidades de letras. Tras cada inserción, el diccionario contiene solo las palabras ya leídas, cada una en la lista de su firma. Conserva duplicados y el orden de llegada dentro de cada grupo. Con `n` palabras, longitudes `m_i`, longitud máxima `L` y `g` grupos, el tiempo esperado es O(n + Σ m_i log(m_i + 1)); suma ordenación en peor caso y consultas con hash esperado. Con colisiones adversas, las búsquedas podrían añadir O(ng(L + 1)) por las comparaciones de firmas. El espacio auxiliar es O(g(L + 1) + L) como cota: claves guardadas, diccionario y ordenación temporal; la salida guarda O(n + g) referencias, no copias de las palabras.

Al filtrar grupos, `len(grupo) >= 2` conserva grupos con dos o más entradas, aunque una palabra se repita. Si solo necesitas contar parejas, ni siquiera guardes las listas: una palabra nueva forma una pareja con cada entrada anterior de su firma. Antes de actualizar el conteo, suma lo que ya había.
