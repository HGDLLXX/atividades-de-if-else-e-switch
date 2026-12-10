let kwh = 201;
if (kwh <= 100) {
    console.log("Bandeira verde");
} else if (kwh >= 101 && kwh <= 200) {
    console.log("Bandeira amarela");
} else if (kwh > 200) {
    console.log("Bandeira vermelha");
}
