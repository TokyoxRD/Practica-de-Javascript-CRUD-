
let tareas = [];
let editando = false;
let tareaEditandoId = null;


window.onload = function() {
    cargarTareas();
    mostrarTareas();
    
  
    document.getElementById('formTarea').addEventListener('submit', guardarTarea);
    document.getElementById('cancelar').addEventListener('click', cancelarEdicion);
    document.getElementById('filtroPrioridad').addEventListener('change', mostrarTareas);
    document.getElementById('ordenar').addEventListener('change', mostrarTareas);
};


function guardarTarea(event) {
    event.preventDefault();
    
    
    const titulo = document.getElementById('titulo').value;
    const materia = document.getElementById('materia').value;
    const fecha = document.getElementById('fecha').value;
    const prioridad = document.getElementById('prioridad').value;
    const descripcion = document.getElementById('descripcion').value;
    
  
    const tarea = {
        id: editando ? tareaEditandoId : Date.now(),
        titulo: titulo,
        materia: materia,
        fecha: fecha,
        prioridad: prioridad,
        descripcion: descripcion
    };
    
    if (editando) {
        
        const index = tareas.findIndex(t => t.id === tareaEditandoId);
        tareas[index] = tarea;
        editando = false;
        tareaEditandoId = null;
        document.querySelector('.guardar').textContent = ' Guardar Tarea';
    } else {
        
        tareas.push(tarea);
    }
    
    
    guardarEnLocalStorage();
    mostrarTareas();
    
   
    document.getElementById('formTarea').reset();
}


function mostrarTareas() {
    const listaTareas = document.getElementById('listaTareas');
    const filtro = document.getElementById('filtroPrioridad').value;
    const orden = document.getElementById('ordenar').value;
    
    
    let tareasFiltradas = tareas;
    if (filtro !== 'todas') {
        tareasFiltradas = tareas.filter(t => t.prioridad === filtro);
    }
    

    if (orden === 'fecha') {
        tareasFiltradas.sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
    } else if (orden === 'prioridad') {
        const ordenPrioridad = { alta: 1, media: 2, baja: 3 };
        tareasFiltradas.sort((a, b) => ordenPrioridad[a.prioridad] - ordenPrioridad[b.prioridad]);
    }
    

    if (tareasFiltradas.length === 0) {
        listaTareas.innerHTML = '<p class="no-tareas">No hay tareas. ¡Agrega tu primera tarea!</p>';
        return;
    }
    
    let html = '';
    tareasFiltradas.forEach(tarea => {
        const fechaFormateada = new Date(tarea.fecha).toLocaleDateString('es-ES');
        
        html += `
            <div class="tarea-card ${tarea.prioridad}">
                <div class="tarea-header">
                    <div class="tarea-titulo">${tarea.titulo}</div>
                    <div class="tarea-materia">${tarea.materia}</div>
                </div>
                <div class="tarea-fecha"> Entrega: ${fechaFormateada}</div>
                <div class="tarea-prioridad">Prioridad: ${tarea.prioridad}</div>
                <div class="tarea-descripcion">${tarea.descripcion || 'Sin descripción'}</div>
                <div class="botones-tarea">
                    <button class="btn-editar" onclick="editarTarea(${tarea.id})"> Editar</button>
                    <button class="btn-eliminar" onclick="eliminarTarea(${tarea.id})"> Eliminar</button>
                </div>
            </div>
        `;
    });
    
    listaTareas.innerHTML = html;
}


function editarTarea(id) {
    const tarea = tareas.find(t => t.id === id);
    if (!tarea) return;
    

    document.getElementById('titulo').value = tarea.titulo;
    document.getElementById('materia').value = tarea.materia;
    document.getElementById('fecha').value = tarea.fecha;
    document.getElementById('prioridad').value = tarea.prioridad;
    document.getElementById('descripcion').value = tarea.descripcion;
    

    editando = true;
    tareaEditandoId = id;
    document.querySelector('.guardar').textContent = ' Actualizar Tarea';
}

function eliminarTarea(id) {
    if (!confirm('Estás seguro de que quieres eliminar esta tarea?')) {
        return;
    }
    
    tareas = tareas.filter(t => t.id !== id);
    guardarEnLocalStorage();
    mostrarTareas();
}


function cancelarEdicion() {
    editando = false;
    tareaEditandoId = null;
    document.getElementById('formTarea').reset();
    document.querySelector('.guardar').textContent = ' Guardar Tarea';
}


function guardarEnLocalStorage() {
    localStorage.setItem('tareasAcademicas', JSON.stringify(tareas));
}


function cargarTareas() {
    const tareasGuardadas = localStorage.getItem('tareasAcademicas');
    if (tareasGuardadas) {
        tareas = JSON.parse(tareasGuardadas);
    }
}