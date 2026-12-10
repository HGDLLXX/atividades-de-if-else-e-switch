
let consumo = 180;
let bandeira = "amarela";
let precoKwh = 0;
let taxaBandeira = 0;


if (consumo <= 100 && consumo >= 0) {
    precoKwh = 0.60;

} else if (consumo <= 200 && consumo > 100) {
    precoKwh = 0.80;

} else if (consumo > 200) {
    precoKwh = 1.00;

} else {
    console.log("Consumo inválido");
}

switch (bandeira) {
    case "verde":
        taxaBandeira = 0;
        break;

    case "amarela":
        taxaBandeira = 10;
        break;

    case "vermelha":
        taxaBandeira = 25;
        break;
    default:
        console.log("Bandeira desconhecida");
}

if (consumo >= 0 && precoKwh > 0 &&
    (bandeira === "verde" || bandeira === "amarela" || bandeira === "vermelha")) {

    let total = (consumo * precoKwh) + taxaBandeira;

    console.log("Consumo:", consumo, "kWh");
    console.log("Bandeira:", bandeira);
    console.log("Total da conta: R$", total.toFixed(2));
}
