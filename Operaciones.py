import numpy as np

# Definimos los arreglos que no se ven en la imagen para que el código funcione
arreglo1 = np.array([10, 5, 25, 8, 15])
arreglo4 = np.array([2, 3, 1, 5, 4])

# --- Código de la imagen ---

# Operaciones sobre el primer arreglo
maximo = np.max(arreglo1)
minimo = np.min(arreglo1)
media = np.mean(arreglo1)
posmax = np.argmax(arreglo1)
posmin = np.argmin(arreglo1)

# Imprimir los resultados de las operaciones
print("Maximo =", maximo)
print("Minimo =", minimo)
print("Media =", media)
print("posmax =", posmax)
print("posmin =", posmin)

# Multiplicar elemento por elemento y luego sumar los resultados
arreglo6 = np.sum(arreglo1 * arreglo4)

# Imprimir el resultado final
print("Suma Arreglos =", arreglo6)