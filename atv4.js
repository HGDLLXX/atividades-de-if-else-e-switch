let compra = 150;
let falta = compra-150;
let frete = 19.90;
let totalFrete = compra+frete;

if(compra>=150){
    console.log("possui frete grátis. valor total: " , compra)
}else{
    console.log("Não possui frete grátis, valor total com frete: ",totalFrete)
}