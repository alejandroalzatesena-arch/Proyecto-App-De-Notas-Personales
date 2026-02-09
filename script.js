const notaForm = document.getElementById('notaForm');
const tituloInput = document.getElementById('tituloInput');
const contenidoInput = document.getElementById('contenidoInput');
const listaNotas = document.getElementById('listaNotas');

let notas = [];

function renderizarNotas() {
    listaNotas.innerHTML = '';

    
    notas.sort((a, b) => b.importante - a.importante);

    notas.forEach((nota, index) => {
        const div = document.createElement('div');
        div.classList.add('nota-card');
        if (nota.importante) div.classList.add('importante');

        div.innerHTML = `
            <h3>${nota.titulo}</h3>
            <p>${nota.contenido}</p>
            <div class="btns">
                <button onclick="marcarImportante(${index})">${nota.importante ? '⭐ Quitar' : '⭐ Destacar'}</button>
                <button onclick="eliminarNota(${index})">🗑️ Eliminar</button>
            </div>
        `;
        listaNotas.appendChild(div);
    });
}

notaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    
    const nuevaNota = {
        titulo: tituloInput.value,
        contenido: contenidoInput.value,
        importante: false
    };

    notas.push(nuevaNota);
    

    tituloInput.value = '';
    contenidoInput.value = '';
    
    renderizarNotas();
});

function marcarImportante(index) {
    notas[index].importante = !notas[index].importante;
    renderizarNotas();
}

function eliminarNota(index) {
    if(confirm("¿Seguro que quieres eliminar esta nota?")) {
        notas.splice(index, 1);
        renderizarNotas();
    }
}