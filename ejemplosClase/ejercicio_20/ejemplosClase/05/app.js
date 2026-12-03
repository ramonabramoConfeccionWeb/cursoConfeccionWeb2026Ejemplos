function calcularTotal(precio, unidades) {
    return precio * unidades;
}

function formatearMoneda(valor) {
    return valor.toFixed(2) + ' €';
}

// variables y constantes globales
const productos = [];

// constantes al DOM

// este es el dialogo para añadir un producto
const dialogoAdd = document.querySelector('#dialogoAdd');

// este es el dialogo para ver todos los productos
const dialogoTodos = document.querySelector('#dialogoTodos');

// estos son los botones
const btnAbrirAdd = document.querySelector('#btnAbrirAdd');
const btnAbrirTodos = document.querySelector('#btnAbrirTodos');
const btnCerrarTodos = document.querySelector('#btnCerrarTodos');

// eventos
// este evento se ejecuta cuando se abre el dialogo para añadir un producto
btnAbrirAdd.addEventListener('click', () => {
    dialogoAdd.showModal();
});

// este evento se ejecuta cuando se abre el dialogo para ver todos los productos
btnAbrirTodos.addEventListener('click', () => {

    dialogoTodos.showModal();
});

// este evento se ejecuta cuando se cierra el dialogo para ver todos los productos
btnCerrarTodos.addEventListener('click', () => {
    dialogoTodos.close();
});

// este evento se ejecuta cuando se cierra el dialogo para añadir un producto
dialogoAdd.addEventListener('close', () => {
    // constantes y variables locales
    const botonPulsado = dialogoAdd.returnValue;



    // constantes al DOM
    const formulario = dialogoAdd.querySelector('form');
    const inputNombre = document.querySelector('#nombre');
    const inputPrecio = document.querySelector('#precio');
    const inputUnidades = document.querySelector('#unidades');

    const cajaUltimoProducto = document.querySelector('#cajaUltimoProducto');
    const templateUltimo = document.querySelector('#templateUltimo').content;

    const tbodyProductos = document.querySelector('#tbodyProductos');
    const templateFila = document.querySelector('#templateFila').content;

    if (botonPulsado === 'añadir') {
        // entradas
        const productoNuevo = {
            nombre: inputNombre.value,
            precio: parseFloat(inputPrecio.value),
            unidades: parseInt(inputUnidades.value),
            total: 0
        };


        // procesamiento
        productoNuevo.total = calcularTotal(productoNuevo.precio, productoNuevo.unidades);
        productos.push(productoNuevo);

        const fragmentoUltimo = document.createDocumentFragment();
        const clonUltimo = templateUltimo.cloneNode(true);

        const fragmentoFila = document.createDocumentFragment();
        const clonFila = templateFila.cloneNode(true);

        // salidas

        // 1. Inyectar datos en el clon del Último Producto
        clonUltimo.querySelector('.val-nombre').textContent = productoNuevo.nombre;
        clonUltimo.querySelector('.val-precio').textContent = formatearMoneda(productoNuevo.precio);
        clonUltimo.querySelector('.val-unidades').textContent = productoNuevo.unidades;
        clonUltimo.querySelector('.val-total').textContent = formatearMoneda(productoNuevo.total);

        fragmentoUltimo.appendChild(clonUltimo);

        // Limpiar la caja e insertar el fragmento del último producto
        cajaUltimoProducto.innerHTML = '';
        cajaUltimoProducto.appendChild(fragmentoUltimo);

        // 2. Inyectar datos en el clon de la Fila de Inventario
        clonFila.querySelector('.td-nombre').textContent = productoNuevo.nombre;
        clonFila.querySelector('.td-precio').textContent = formatearMoneda(productoNuevo.precio);
        clonFila.querySelector('.td-unidades').textContent = productoNuevo.unidades;
        clonFila.querySelector('.td-total').textContent = formatearMoneda(productoNuevo.total);

        fragmentoFila.appendChild(clonFila);

        // Añadir la fila al tbody
        tbodyProductos.appendChild(fragmentoFila);
    }

    // Resetear siempre el formulario al cerrar
    formulario.reset();
});
