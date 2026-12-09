# Serialize and Deserialize Binary Tree

Convertir un árbol en texto exige conservar la forma. En preorden, la raíz con solo hijo izquierdo `3` y la raíz con solo hijo derecho `3` tienen los mismos valores. Escribe `#` por cada hijo ausente para distinguirlas.

```python
print(','.join(['8','3','#','#','#']))
print(','.join(['8','#','3','#','#']))
```

Salida:

```text
8,3,#,#,#
8,#,3,#,#
```

## Solución recomendada

Al escribir, emite primero el valor, luego la izquierda y la derecha. Al leer, consume una pieza con `next()`: `#` cierra una rama; un entero abre dos posiciones, que se leen en el mismo orden. Cada llamada consume exactamente el bloque de un subárbol, por lo que la lectura deshace la escritura. El lector presupone texto producido por el escritor.

```python
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der

def escribir(nodo):
    piezas = []
    def visitar(a):
        if a is None:
            piezas.append('#')
            return
        piezas.append(str(a.valor))
        visitar(a.izq)
        visitar(a.der)
    visitar(nodo)
    return ','.join(piezas)

def leer(texto):
    piezas = iter(texto.split(','))
    def tomar():
        pieza = next(piezas)
        if pieza == '#': return None
        a = Nodo(int(pieza))
        a.izq = tomar()
        a.der = tomar()
        return a
    return tomar()

texto = escribir(Nodo(8,None,Nodo(3)))
print(texto)
b = leer(texto)
print(b.izq is None, b.der.valor)
```

[Recorrido paso a paso](../walkthroughs/serialize-and-deserialize-binary-tree.json)

Salida:

```text
8,#,3,#,#
True 3
```

Θ(L) tiempo para `L` caracteres de la representación, suponiendo enteros de tamaño acotado y conversiones de coste proporcional a sus dígitos. La pila usa Θ(h + 1) para `h` niveles. Los tokens y la salida textual usan O(L); al leer se construyen además `n` nodos de salida.

Para comprobar un texto, puedes contar huecos en vez de crear nodos: incluso la raíz ocupa un hueco. Cada entero consume un hueco y abre dos nuevos; cada `#` consume uno y no abre ninguno.

[Problema original en LeetCode](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/)
