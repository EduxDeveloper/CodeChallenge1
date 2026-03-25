let Imagen = function(titulo, artista, fecha) {
    this.titulo = titulo;
    this.artista = artista;
    this.fecha = fecha;
};

let imagenes = {
    lista: [],
    contiene: function(titulo) {
        return this.lista.some(img => img.titulo === titulo);
    },
    agregar: function(titulo, artista, fecha) {
        if (!this.contiene(titulo)) {
            this.lista.push(new Imagen(titulo, artista, fecha));
        }
    },
    mostrar: function() {
        this.lista.forEach(img => {
            img.mostrar();
        });
    },
    limpiar: function() {
        this.lista = [];
    }
};

imagenes.editar = function(titulo, artista, fecha) {
    let imagen = this.lista.find(img => img.titulo === titulo);
    if (imagen) {
        imagen.artista = artista;
        imagen.fecha = fecha;
    }
};

imagenes.eliminar = function(titulo) {
    let indice = this.lista.findIndex(img => img.titulo === titulo);
    if (indice !== -1) {
        this.lista.splice(indice, 1);
    }
};

Imagen.prototype.mostrar = function() {
    console.log(`${this.titulo} (${this.artista}, ${this.fecha})`);
};

imagenes.agregar('Mona Lisa', 'Leonardo da Vinci', 1503);
imagenes.agregar('The Last Supper', 'Leonardo da Vinci', 1495);
imagenes.agregar('The Starry Night', 'Vincent van Gogh', 1889);
imagenes.editar('Mona Lisa', 'Leonardo da Vinci', 1504);
imagenes.eliminar('The Last Supper');
imagenes.mostrar();
