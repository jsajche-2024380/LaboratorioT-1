// Base de datos de contactos
const contactos = {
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
    },
    4: {
        nombre: "Ana López",
        telefono: "+502 4567-8901",
        email: "ana.lopez@email.com",
        direccion: "Zona 11, Ciudad de Guatemala",
        empresa: "Creative Agency"
    },
    5: {
        nombre: "Pedro Martínez",
        telefono: "+502 5678-9012",
        email: "pedro.martinez@email.com",
        direccion: "Zona 13, Ciudad de Guatemala",
        empresa: "Developer Co."
    },
    6: {
        nombre: "Laura Castro",
        telefono: "+502 6789-0123",
        email: "laura.castro@email.com",
        direccion: "Zona 16, Ciudad de Guatemala",
        empresa: "Business Group"
    }
};

// Mostrar detalles del contacto
function mostrarDetalles(idContacto) {
    const contacto = contactos[idContacto];
    const cuadro = document.getElementById('cuadroDetalles');
    
    // Actualizar información
    document.getElementById('nombreDetalle').textContent = contacto.nombre;
    document.getElementById('telefonoDetalle').textContent = contacto.telefono;
    document.getElementById('emailDetalle').textContent = contacto.email;
    document.getElementById('direccionDetalle').textContent = contacto.direccion;
    document.getElementById('empresaDetalle').textContent = contacto.empresa;
    
    // Mostrar cuadro
    cuadro.classList.add('visible');
}

// Ocultar detalles cuando el mouse sale
function ocultarDetalles() {
    const cuadro = document.getElementById('cuadroDetalles');
    cuadro.classList.remove('visible');
}
