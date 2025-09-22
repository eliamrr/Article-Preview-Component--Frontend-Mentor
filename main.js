// Boton 
const botonPrincipal = document.getElementById("boton_principal");
// Caja Oculta
const cajaOculta = document.getElementById("caja_dos")
botonPrincipal.addEventListener("click", ()=>{
    // Guardamos todos los estilos
    const todosLosEstilos = window.getComputedStyle(cajaOculta)
    // Guardamos el estado del display
    const estado = todosLosEstilos.getPropertyValue("display")
    if(estado == "none"){
        cajaOculta.style.display = "flex"
    }else if(estado == "flex"){
        cajaOculta.style.display = "none"
    }
})