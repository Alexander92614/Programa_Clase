// Utilidad para sincronizar localStorage con el backend
function guardarColaLocal(cola) {
    localStorage.setItem('cola', JSON.stringify(cola));
}

function obtenerColaLocal() {
    const datos = localStorage.getItem('cola');
    return datos ? JSON.parse(datos) : null;
}

async function refrescar_tabla() {
    try {
        const response = await fetch('/api/cola');
        if (!response.ok) throw new Error('Error al obtener la cola.');
        const cola = await response.json();
        guardarColaLocal(cola); // Actualiza localStorage con datos del backend
        mostrarCola(cola);
    } catch (error) {
        console.error('Error:', error);
        mostrarCola(obtenerColaLocal() || []);
    }
}

function mostrarCola(cola) {
    const cuerpoTabla = document.getElementById('cuerpo-tabla');
    cuerpoTabla.innerHTML = '';
    if (cola.length === 0) {
        const fila = document.createElement('tr');
        const celda = document.createElement('td');
        celda.colSpan = 2;
        celda.textContent = 'No hay nadie en la cola.';
        celda.style.textAlign = 'center';
        fila.appendChild(celda);
        cuerpoTabla.appendChild(fila);
    } else {
        cola.forEach((nombre, index) => {
            const fila = document.createElement('tr');
            const celdaTurno = document.createElement('td');
            const celdaNombre = document.createElement('td');
            celdaTurno.textContent = index + 1;
            celdaNombre.textContent = nombre;
            fila.appendChild(celdaTurno);
            fila.appendChild(celdaNombre);
            cuerpoTabla.appendChild(fila);
        });
    }
}

document.getElementById('btn-agregar').addEventListener('click', async () => {
    const nombreInput = document.getElementById('nombre-persona');
    const nombre = nombreInput.value.trim();
    if (nombre) {
        // Actualiza backend
        await fetch('/api/agregar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre: nombre }),
        });
        // Actualiza localStorage
        let colaLocal = obtenerColaLocal() || [];
        colaLocal.push(nombre);
        guardarColaLocal(colaLocal);
        nombreInput.value = '';
        mostrarCola(colaLocal);
        setTimeout(refrescar_tabla, 200); // Sincroniza con backend
    }
});

document.getElementById('nombre-persona').addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        document.getElementById('btn-agregar').click();
    }
});

document.getElementById('btn-atender').addEventListener('click', async () => {
    // Actualiza backend
    await fetch('/api/atender', {
        method: 'POST',
    });
    // Actualiza localStorage
    let colaLocal = obtenerColaLocal() || [];
    if (colaLocal.length > 0) colaLocal.shift();
    guardarColaLocal(colaLocal);
    mostrarCola(colaLocal);
    setTimeout(refrescar_tabla, 200); // Sincroniza con backend
});

document.addEventListener('DOMContentLoaded', () => {
    // Si hay datos en localStorage, los muestra primero
    const colaLocal = obtenerColaLocal();
    if (colaLocal) mostrarCola(colaLocal);
    refrescar_tabla();
});
