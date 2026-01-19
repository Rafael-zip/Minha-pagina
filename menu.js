let btnMenu = document.getElementById('btn-menu')
let menu = document.getElementById('menu-mobile')
let btnFechar = document.getElementById('btn-fechar')
let overlay = document.querySelector('.overlay-menu')
let linksMenu = document.querySelectorAll('#menu-mobile nav a')

// Abrir / fechar menu (toggle)
btnMenu.addEventListener('click', () => {
    menu.classList.toggle('abrir-menu')
})

// Fechar pelo botão X
btnFechar.addEventListener('click', () => {
    menu.classList.remove('abrir-menu')
})

// Fechar clicando no overlay
overlay.addEventListener('click', () => {
    menu.classList.remove('abrir-menu')
})

// Fechar ao clicar em qualquer opção do menu
linksMenu.forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('abrir-menu')
    })
})
