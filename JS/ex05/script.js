let num = document.querySelector('input#num')
let lista = document.querySelector('select#lista')
let res = document.querySelector('div#res')
let valores = []
let soma = 0

function numero(n) {
    if (Number(n) >= 1 && Number(n) <= 100) {
        return true
    } else {
        return false
    }
}

function listagem(n, l) {
    if (l.indexOf(Number(n)) != -1) {
        return true
    } else {
        return false
    }
}

function add() {
    if (numero(num.value) && !listagem(num.value, valores)) {
        valores.push(Number(num.value))
        let item = document.createElement('option')
        item.text = `Valor ${num.value} adicionado.`
        lista.appendChild(item)
        res.innerHTML = ''
    } else {
        window.alert('O valor digitado é inválido! Digite outro valor!')
    }
    num.value = ''
    num.focus()
}

function fim() {
    if (valores.length == 0) {
        window.alert('Adicione valores!')
    } else {
        let ma = valores[0]
        let me = valores[0]
        let soma = 0
        let media = 0
        for (let p in valores) {
            soma += valores[p]
            if (valores[p] > ma) {
                ma = valores[p]
            }
            if (valores[p] < me) {
                me = valores[p]
            }
        }
        media = soma / valores.length
        res.innerHTML = ''
        res.innerHTML += `<p>Ao todo, temos ${valores.length} números cadastrados;`
        res.innerHTML += `<p>O maior valor informado foi ${ma};`
        res.innerHTML += `<p>O menor valor informado foi ${me};`
        res.innerHTML += `<p>A soma dos valores é ${soma};`
        res.innerHTML += `<p>A média dos valores é ${media}.`
    }
}