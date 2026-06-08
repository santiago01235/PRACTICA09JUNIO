function validar(){

    let nombre =
    document.getElementById("nombre").value;

    let correo =
    document.getElementById("correo").value;

    let mensaje =
    document.getElementById("mensaje").value;

    if(nombre == "" ||
       correo == "" ||
       mensaje == ""){

        document.getElementById("resultado").innerHTML =
        " Complete todos los campos";

    }else{

        document.getElementById("resultado").innerHTML =
        " Formulario enviado correctamente";

    }

}



function convertir(){

    let origen =
    parseInt(document.getElementById("origen").value);

    let numero =
    document.getElementById("numero").value;

    let destino =
    parseInt(document.getElementById("destino").value);

    let decimal =
    parseInt(numero, origen);

    let resultado =
    decimal.toString(destino);

    document.getElementById("resultado").innerHTML =
    "Resultado: " + resultado.toUpperCase();

}



async function obtenerClima(){
    var ciudad = document.getElementById("ciudad").value;
    var apiKey="0fb4a877616b7817ce185f0e98fce854";
    var url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric`;
    try{
        var respuesta = await fetch(url);
        if(!respuesta.ok){
            throw new Error("Ciudad no encontrada");
        }
        var datos=await respuesta.json();
        document.getElementById("resultado").innerHTML = `El clima en ${ciudad} es ${datos.weather[0].description} con una temperatura de ${datos.main.temp}°C.`;
    }
    catch(error){
        document.getElementById("resultado").innerHTML = "Error al obtener el clima: " + error.message;
    }
}