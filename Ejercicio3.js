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
            console.log(`${img.titulo} (${img.artista}, ${img.fecha})`);
        });
    },

    limpiar: function() {
        this.lista = [];
    }
};

imagenes.agregar('Mona Lisa', 'Leonardo da Vinci', 1503);
imagenes.agregar('The Last Supper', 'Leonardo da Vinci', 1495);
imagenes.agregar('The Starry Night', 'Vincent van Gogh', 1889);
imagenes.agregar('Mona Lisa', 'Leonardo da Vinci', 1503); // No se añadirá (duplicado)

imagenes.mostrar();
// -> Mona Lisa (Leonardo da Vinci, 1503)
// -> The Last Supper (Leonardo da Vinci, 1495)
// -> The Starry Night (Vincent van Gogh, 1889)

imagenes.limpiar();
imagenes.mostrar(); 