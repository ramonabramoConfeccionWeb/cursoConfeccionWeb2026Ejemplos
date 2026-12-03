const productos = [];
const dialogo = document.querySelector('#cuadro1');
const botonEnviar = document.querySelector('#btnEnviar');
const botonCerrar = document.querySelector('#btnCerrar');
const botonAbrir = document.querySelector('#btnAbrir');

botonAbrir.addEventListener('click', () => {
    dialogo.showModal();
});

dialogo.addEventListener('close', () => {
    const formulario = document.querySelector('form');
    const botonPulsado = dialogo.returnValue;
    if (botonPulsado === 'enviar') {
        const inputNombre = document.querySelector('#nombre');
        const inputPeso = document.querySelector('#peso');
        const producto = {
            nombre: inputNombre.value,
            peso: inputPeso.value
        };
        // añadir el producto al array
        productos.push(producto);
        // añado el ultimo producto al tbody
        const salida = document.querySelector('tbody');
        const fragmento = document.createDocumentFragment();
        const template = document.querySelector('template').content;
        const clon = template.cloneNode(true);
        clon.querySelector('#tdnombre').textContent = producto.nombre;
        clon.querySelector('#tdpeso').textContent = producto.peso;
        fragmento.appendChild(clon);
        // añado el fragmento al tbody
        salida.appendChild(fragmento);

    }
    formulario.reset();

});

