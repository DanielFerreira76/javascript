var i = 47
console.log(`Você tem ${i} anos`)
if (i < 16) {
    console.log('Não vota')
} else if (i < 18 || i > 65) {
    console.log('Voto opcional')
} else {
    console.log('Vota')
}