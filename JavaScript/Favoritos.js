const favoritos = {
    1: {
        nombre: "Juan Pérez",
        telefono: "+502 1234-5678",
        email: "juan.perez@email.com",
        direccion: "Zona 10, Ciudad de Guatemala",
        empresa: "Tech Solutions"
    },
    2: {
        nombre: "María González",
        telefono: "+502 2345-6789",
        email: "maria.gonzalez@email.com",
        direccion: "Zona 14, Ciudad de Guatemala",
        empresa: "Design Studio"
    },
    3: {
        nombre: "Carlos Ramírez",
        telefono: "+502 3456-7890",
        email: "carlos.ramirez@email.com",
        direccion: "Zona 15, Ciudad de Guatemala",
        empresa: "Marketing Plus"
    }
};

function mostrarDetalles(idFavorito) {
    const favorito = favoritos[idFavorito];
    const cuadro = document.getElementById('cuadroDetalles');

    document.getElementById('nombreDetalle').textContent = favorito.nombre;
    document.getElementById('telefonoDetalle').textContent = favorito.telefono;
    document.getElementById('emailDetalle').textContent = favorito.email;
    document.getElementById('direccionDetalle').textContent = favorito.direccion;
    document.getElementById('empresaDetalle').textContent = favorito.empresa;

    cuadro.classList.add('visible');
}

function ocultarDetalles() {
    const cuadro = document.getElementById('cuadroDetalles');
    cuadro.classList.remove('visible');
}
