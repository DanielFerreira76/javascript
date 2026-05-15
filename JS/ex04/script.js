function gerar() {
    var n = document.getElementById('num')
    var t = document.getElementById('seltab')
    if (n.value.length == 0) {
        window.alert('Dados inválidos! Digite um número')
    } else {
        var num = Number(n.value)
        let c = 1
        t.innerHTML = ''
        while (c <= 10) {
            let i = document.createElement('option')
            i.text = `${num} × ${c} = ${num * c}`
            i.value = `tab${c}`
            t.appendChild(i)
            c++
        }
    }
}