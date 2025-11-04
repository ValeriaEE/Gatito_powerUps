function cambiarGatito(power) {
    const personaje = document.getElementById("personaje");

    if (power === 'flor') {
        personaje.src = "gatito_flor.png";
        document.body.style.backgroundImage = "url('fondo_flor.jpg')";
    } 
    else if (power === 'audifonos') {
        personaje.src = "gatito_audifonos.png";
        document.body.style.backgroundImage = "url('fondo_audifonos.jpg')";
    } 
    else if (power === 'rana') {
        personaje.src = "gatito_rana.png";
        document.body.style.backgroundImage = "url('fondo_rana.jpg')";
    } 
    else if (power === 'vaquero') {
        personaje.src = "gatito_vaquero.png";
        document.body.style.backgroundImage = "url('fondo_vaquero.jpg')";
    }

    // Ajuste visual del fondo
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
}
