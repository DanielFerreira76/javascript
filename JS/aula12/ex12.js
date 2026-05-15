/*Código escrito por amor.
Por ela. Pela nossa vida. Pelo futuro.*/
var h = new Date().getHours()
console.log(`Agora são exatamente ${h} horas`)
if (h < 6) {
    console.log('Boa Madrugada!')
} else if (h < 13) {
    console.log('Bom Dia!')
} else if (h < 18) {
    console.log('Boa Tarde!')
} else {
    console.log('Boa Noite!')
}