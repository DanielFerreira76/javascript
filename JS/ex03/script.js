function contar() {
    var i = document.getElementById('inicio')
    var f = document.getElementById('fim')
    var p = document.getElementById('passo')
    var res = document.getElementById('res')
    if (i.value.length == 0 || f.value.length == 0 || p.value.length == 0) {
        res.innerHTML = 'Impossível contar!'
        window.alert('Erro, faltam dados!')
    } else {
        res.innerHTML = 'Contando: <br>'
        let ini = Number(i.value)
        let fim = Number(f.value)
        let pss = Number(p.value)
        if (pss <= 0) {
            window.alert('Passo Inválido Considerando Passo = 1')
            pss = 1
        } 
        if (ini < fim) {
            for (let c = ini; c <= fim; c += pss) {
                res.innerHTML += `${c} \u{1F449}`
            }
        } else {
            for(let c = ini; c >= fim; c -= pss) {
                res.innerHTML += `${c} \u{1F449}`
            }
        }
        res.innerHTML += `\u{1F3C1}`
    }
}