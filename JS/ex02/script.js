function verificar() {
    var a = new Date().getFullYear()
    var b = window.document.getElementById('ano')
    var res = window.document.getElementById('res')
    if (b.value.length == 0 || b.value > a) {
        window.alert('ERRO! Verifique os dados e tente novamente!')
    } else {
        var s = window.document.getElementsByName('sex')
        var i = a - b.value
        var img = window.document.createElement('img')
        img.setAttribute('id', 'img')
        if (s[0].checked) {
            var g = 'Homem'
            if (i >= 0 && i < 18) {
                img.setAttribute('src', 'img/menino.jpg')
            } else if (i < 30) {
                img.setAttribute('src', 'img/moço.jpg')
            } else if (i < 60) {
                img.setAttribute('src', 'img/homem.jpg')
            } else {
                img.setAttribute('src', 'img/velho.jpg')
            }
        } else if (s[1].checked) {
            var g = 'Mulher'
            if (i >= 0 && i < 18) {
                img.setAttribute('src', 'img/menina.jpg')
            } else if (i < 30) {
                img.setAttribute('src', 'img/moça.jpg')
            } else if (i < 60) {
                img.setAttribute('src', 'img/mulher.jpg')
            } else {
                img.setAttribute('src', 'img/velha.jpg')
            }
        }
        res.style.textAlign = 'center'
        res.innerHTML = `Foi detectado: ${g} de ${i} anos`
        res.appendChild(img)
    }
}