var urlBase= "https://restcountries.com/v3.1/"

function consumirApiPaises(){

var path = "independent?status=true"
var endpoint = urlBase + path

fetch(endpoint)
.then(respuesta => respuesta.json())
.then(paisesJSON => {

    adicionarDatosTabla(paisesJSON)


})

}

function adicionarDatosTabla(paisesJSON){

    //var tablaPaises = document.getElementById("tablaPaises")

    paisesJSON.forEach(pais => {
        var fila = tablaPaises.insertRow(-1)

        console.log(pais)

        var columnaNombreComun = fila.insertCell(0)
        var columnaNombreOficial = fila.insertCell(1)
        var columnaCapital = fila.insertCell(2)

        columnaNombreComun.innerHTML = pais.name.common
        columnaNombreOficial.innerHTML = pais.name.official
        columnaCapital.innerHTML = pais.capital

    
    });



}