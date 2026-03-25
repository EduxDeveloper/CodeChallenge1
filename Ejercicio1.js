let imagenes = [
    {
        titulo: 'Mona Lisa',
        artista: 'Leonardo da Vinci',
        fecha: 1503
    },
    {
        titulo: 'The Last Supper',
        artista: 'Leonardo da Vinci',
        fecha: 1495
    },
    {
        titulo: 'The Starry Night',
        artista: 'Vincent van Gogh',
        fecha: 1889
    },
    {
        titulo: 'The Scream',
        artista: 'Edvard Munch',
        fecha: 1893
    },
    {
        titulo: 'Guernica',
        artista: 'Pablo Picasso',
        fecha: 1937
    },
    {
        titulo: 'The Kiss',
        artista: 'Gustav Klimt',
        fecha: 1907
    },
    {
        titulo: 'Girl With a Pearl Earring',
        artista: 'Johannes Vermeer',
        fecha: 1665
    },
    {
        titulo: 'The Birth of Venus',
        artista: 'Sandro Botticelli',
        fecha: 1485
    },
    {
        titulo: 'Las Meninas',
        artista: 'Diego Velázquez',
        fecha: 1656
    },
    {
        titulo: 'Creation of Adam',
        artista: 'Michelangelo',
        fecha: 1512
    }
];


imagenes.forEach(imagen => {
    console.log(`${imagen.titulo} (${imagen.artista}, ${imagen.fecha})`);
});