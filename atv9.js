let x = 2;
let s = 1;
let quantidade = 2;

switch(x){
    case 1:
        console.log("X-Burguer (R$ 18)")
        valor = 18*quantidade
        console.log(quantidade,"x =",valor)
    break

    case 2:
        console.log("X-Salada (R$ 21)");
        valor = 21*quantidade
        console.log(quantidade,"x =",valor)
    break

    case 3:
        console.log("X-Tudo (R$ 27")
        valor = 27*quantidade
        console.log(quantidade,"x =",valor)
    break
}
switch(s){
    case 1:
        console.log("Suco natural (R$ 9)")
        valor = 9*quantidade
        console.log(quantidade,"x =",valor)
}
