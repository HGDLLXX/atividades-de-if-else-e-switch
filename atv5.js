let bateria = 20;
let carregando = false;

if (bateria <= 20 && carregando === false) {
    console.log("Modo economia ativado")
} else {
    console.log("Carregando...", bateria + "%")
}
