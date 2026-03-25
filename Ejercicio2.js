
let Imagen = function(titulo, artista, fecha) {
    this.titulo = titulo;
    this.artista = artista;
    this.fecha = fecha;
}


let obtenerImagen = function(titulo, artista, fecha) {
    return {
        titulo,
        artista,
        fecha
    }
}

let imagenes1 = [];
let imagenes2 = [];


imagenes.forEach(imagen => 
    imagenes1.push(new Imagen(imagen.titulo, imagen.artista, imagen.fecha))
);


imagenes1.forEach(imagen => 
    imagenes2.push(obtenerImagen(imagen.titulo, imagen.artista, imagen.fecha))
);


imagenes2.forEach(imagen => {
    console.log(`${imagen.titulo} (${imagen.artista}, ${imagen.fecha})`);
});