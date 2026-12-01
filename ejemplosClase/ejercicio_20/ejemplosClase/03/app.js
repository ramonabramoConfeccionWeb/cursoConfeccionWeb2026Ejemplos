
const personas = [
    {
        nombre: 'Juan',
        edad: 30,
        profesion: 'Programador'
    },
    {
        nombre: 'Pedro',
        edad: 25,
        profesion: 'Diseñador'
    },
    {
        nombre: 'Maria',
        edad: 35,
        profesion: 'Administrador'
    }
];

const productos = [
    {
        nombre: 'Laptop',
        precio: 1000,
        categoria: 'Electronica'
    },
    {
        nombre: 'Mouse',
        precio: 50,
        categoria: 'Electronica'
    },
    {
        nombre: 'Teclado',
        precio: 100,
        categoria: 'Electronica'
    }
];

const mascotas = [
    {
        nombre: 'Firulais',
        especie: 'Perro',
        edad: 5
    },
    {
        nombre: 'Mimi',
        especie: 'Gato',
        edad: 3
    },
    {
        nombre: 'Piolin',
        especie: 'Pajaro',
        edad: 1
    }
];



const listado = document.querySelector('#listado');
const plantillaPersonas = document.querySelector('#persona').content;
const plantillaProductos = document.querySelector('#producto').content;
const plantillaMascotas = document.querySelector('#mascota').content;
const plantillaTitulo = document.querySelector('#titulo').content;


const tituloPersonas = plantillaTitulo.cloneNode(true);
tituloPersonas.querySelector('h2').textContent = 'Personas';
listado.appendChild(tituloPersonas);

// Agregar personas
personas.forEach(persona => {
    const clone = plantillaPersonas.cloneNode(true);
    clone.querySelectorAll('.value')[0].textContent = persona.nombre;
    clone.querySelectorAll('.value')[1].textContent = persona.edad;
    clone.querySelectorAll('.value')[2].textContent = persona.profesion;
    listado.appendChild(clone);
});



// Agregar productos
const tituloProductos = plantillaTitulo.cloneNode(true);
tituloProductos.querySelector('h2').textContent = 'Productos';
listado.appendChild(tituloProductos);


productos.forEach(producto => {
    const clone = plantillaProductos.cloneNode(true);
    clone.querySelectorAll('.value')[0].textContent = producto.nombre;
    clone.querySelectorAll('.value')[1].textContent = producto.precio;
    clone.querySelectorAll('.value')[2].textContent = producto.categoria;
    listado.appendChild(clone);
});



// Agregar mascotas
const tituloMascotas = plantillaTitulo.cloneNode(true);
tituloMascotas.querySelector('h2').textContent = 'Mascotas';
listado.appendChild(tituloMascotas);

mascotas.forEach(mascota => {
    const clone = plantillaMascotas.cloneNode(true);
    clone.querySelectorAll('.value')[0].textContent = mascota.nombre;
    clone.querySelectorAll('.value')[1].textContent = mascota.especie;
    clone.querySelectorAll('.value')[2].textContent = mascota.edad;
    listado.appendChild(clone);
});

