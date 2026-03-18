//Definición
let nombreHeroe = "Gravity hero";
let poder = "Control de Gravedad";
let nivelEnergia = 100;
let ciudad = "Lima";
let enemigo = "Dr. Cono";

//Simulación Historia
console.log("--Inicio de la misión--");
console.log(nombreHeroe + " se encuentra patrullando las calles de " + ciudad + ".");
console.log(" Su poder de " + poder +  " esta al maximo. Energia: " + nivelEnergia + "%.");

//Evento (Un enemigo ataca)
console.log("¡Alerta!" + enemigo + " esta atacando el centro de la ciudad!");
console.log(nombreHeroe + " se dirige a la zona del conflicto.");
console.log("¡Enfrentamiento!");
console.log(nombreHeroe + " usa su poder para levantar escombros y lanzarlos contra el enemigo.");
nivelEnergia = nivelEnergia - 30;
console.log("Energia restante: " + nivelEnergia + "%");
console.log(enemigo + " dispara sus rayos laser.");

//Resultado
console.log("¡Victoria!");
console.log(nombreHeroe + " derrota a " + enemigo + " y salva el dia.");

