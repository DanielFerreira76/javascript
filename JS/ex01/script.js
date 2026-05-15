function atv() {
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('img')
    var h = new Date().getHours()
    if (h >= 0 && h < 12) {
        // manhã
        img.src = 'fm.jpg'
        window.document.body.style.background = '#f3ce8b'
        msg.innerHTML = `Agora são ${h} horas. Bom dia!`
    } else if (h >= 12 && h < 18) {
        // tarde
        img.src = 'ft.jpg'
        window.document.body.style.background = '#f5852aff'
        msg.innerHTML = `Agora são ${h} horas. Boa tarde!`
    } else {
        // noite
        img.src = 'fn.jpg'
        window.document.body.style.background = '#544aaa'
        msg.innerHTML = `Agora são ${h} horas. Boa noite!`
    }
}