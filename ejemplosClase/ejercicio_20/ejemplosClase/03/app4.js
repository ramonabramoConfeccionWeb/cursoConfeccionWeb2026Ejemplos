
/**
 * he quitado el metodo obtenerFicha() de las clases que heredan de TarjetaBase
 * solo coloca el metodo obtenerFicha() en la clase TarjetaBase
 */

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

class TarjetaBase {

    constructor(idPlantilla, campos) {
        this.idPlantilla = idPlantilla;
        this.campos = campos;
    }

    obtenerFicha() {
        const plantilla = document.querySelector(this.idPlantilla).content;
        const clone = plantilla.cloneNode(true);
        const valores = clone.querySelectorAll('.value');
        this.campos.forEach((campo, indice) => {
            valores[indice].textContent = this[campo];
        });
        return clone;
    }
}

class Persona extends TarjetaBase {
    constructor(nombre, edad, profesion) {
        // campos a mostrar en la ficha
        const campos = ['nombre', 'edad', 'profesion'];

        super('#persona', campos);
        this.nombre = nombre;
        this.edad = edad;
        this.profesion = profesion;
        this.poblacion = poblacion;

    }

}

class Producto extends TarjetaBase {
    constructor(nombre, precio, categoria) {
        // campos a mostrar en la ficha
        const campos = ['nombre', 'precio', 'categoria'];

        super('#producto', campos);
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;

    }

}

class Mascota extends TarjetaBase {
    constructor(nombre, especie, edad) {
        // campos a mostrar en la ficha
        const campos = ['nombre', 'especie', 'edad'];

        super('#mascota', campos);
        this.nombre = nombre;
        this.especie = especie;
        this.edad = edad;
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
    fragmento.appendChild(objetoPersona.obtenerFicha());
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
