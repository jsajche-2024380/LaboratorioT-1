
function handleLogin() {
    const usuario = document.getElementById('usuario').value;
    const password = document.getElementById('password').value;
    
    if (usuario && password) {
        alert('¡Bienvenido, ' + usuario + '!');
        window.location.href = "Contactos.html";
    } else {
        alert('Por favor completa todos los campos');
    }
}