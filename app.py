
from flask import Flask, jsonify, render_template, request
import json
import os

app = Flask(__name__)

# Ruta del archivo donde se guarda la cola
ARCHIVO_COLA = 'cola.json'

def cargar_cola():
    if os.path.exists(ARCHIVO_COLA):
        with open(ARCHIVO_COLA, 'r', encoding='utf-8') as f:
            try:
                return json.load(f)
            except Exception:
                return []
    return []

def guardar_cola(cola):
    with open(ARCHIVO_COLA, 'w', encoding='utf-8') as f:
        json.dump(cola, f, ensure_ascii=False)

cola = cargar_cola()

# 2. Crear la ruta principal (/) que renderice el archivo index.html.
@app.route('/')
def index():
    return render_template('index.html')

# 3. Crear una ruta (/api/cola) para obtener el estado actual de la cola.
@app.route('/api/cola')
def obtener_cola():
    return jsonify(cola)

# 4. Crear una ruta (/api/agregar) que reciba un nombre y lo añada al final de la lista.
@app.route('/api/agregar', methods=['POST'])
def agregar_a_cola():
    datos = request.get_json()
    nombre = datos.get('nombre')
    if nombre:
        cola.append(nombre)
        guardar_cola(cola)
    return jsonify(success=True)

# 5. Crear una ruta (/api/atender) que elimine el primer elemento de la lista.
@app.route('/api/atender', methods=['POST'])
def atender_de_cola():
    if cola:
        cola.pop(0)
        guardar_cola(cola)
    return jsonify(success=True)

if __name__ == '__main__':
    app.run(debug=True)
