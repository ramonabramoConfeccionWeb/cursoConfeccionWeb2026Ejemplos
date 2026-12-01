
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


class Persona {
    constructor(nombre, edad, profesion) {
        this.nombre = nombre;
        this.edad = edad;
        this.profesion = profesion;
    }

    obtenerFicha(plantilla) {
        const plantillaPersonas = document.querySelector(plantilla).content;
        const clone = plantillaPersonas.cloneNode(true);
        clone.querySelectorAll('.value')[0].textContent = this.nombre;
        clone.querySelectorAll('.value')[1].textContent = this.edad;
        clone.querySelectorAll('.value')[2].textContent = this.profesion;
        return clone;
    }
}

class Producto {
    constructor(nombre, precio, categoria) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }

    obtenerFicha(plantilla) {
        const plantillaProductos = document.querySelector(plantilla).content;
        const clone = plantillaProductos.cloneNode(true);
        clone.querySelectorAll('.value')[0].textContent = this.nombre;
        clone.querySelectorAll('.value')[1].textContent = this.precio;
        clone.querySelectorAll('.value')[2].textContent = this.categoria;
        return clone;
    }
}

class Mascota {
    constructor(nombre, especie, edad) {
        this.nombre = nombre;
        this.especie = especie;
        this.edad = edad;
    }

    obtenerFicha(plantilla) {
        const plantillaMascotas = document.querySelector(plantilla).content;
        const clone = plantillaMascotas.cloneNode(true);
        clone.querySelectorAll('.value')[0].textContent = this.nombre;
        clone.querySelectorAll('.value')[1].textContent = this.especie;
        clone.querySelectorAll('.value')[2].textContent = this.edad;
        return clone;
    }
}

class Titulo {
    constructor(texto) {
        this.texto = texto;
    }

    obtenerFicha() {
        const plantillaTitulo = document.querySelector('#titulo').content;
        const clone = plantillaTitulo.cloneNode(true);
        clone.querySelector('h2').textContent = this.texto;
        return clone;
    }
}




const listado = document.querySelector('#listado');
const fragmento = document.createDocumentFragment();

// Agregar personas
const tituloPersonas = new Titulo('Personas');
fragmento.appendChild(tituloPersonas.obtenerFicha());


personas.forEach(persona => {
    const objetoPersona = new Persona(persona.nombre, persona.edad, persona.profesion);
    fragmento.appendChild(objetoPersona.obtenerFicha('#persona'));
});

// Agregar productos
const tituloProductos = new Titulo('Productos');
fragmento.appendChild(tituloProductos.obtenerFicha());


productos.forEach(producto => {
    const objetoProducto = new Producto(producto.nombre, producto.precio, producto.categoria);
    fragmento.appendChild(objetoProducto.obtenerFicha('#producto'));
});

// Agregar mascotas
const tituloMascotas = new Titulo('Mascotas');
fragmento.appendChild(tituloMascotas.obtenerFicha());

mascotas.forEach(mascota => {
    const objetoMascota = new Mascota(mascota.nombre, mascota.especie, mascota.edad);
    fragmento.appendChild(objetoMascota.obtenerFicha('#mascota'));
});

listado.appendChild(fragmento);
