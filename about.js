const hamburger = document.querySelector('.hamburger')

hamburger.addEventListener('click', function () {
    const navbar = document.querySelector('nav')
    const menu = document.querySelector('.menu')
    const container = document.querySelector('.container')
    if (menu.style.display == 'none') {
        navbar.style.backgroundColor = 'black'
        menu.style.display = 'flex'
        container.style.marginTop = '150px'
    }else {
        menu.style.display = 'none'
        navbar.style.backgroundColor = 'transparent'
        container.style.marginTop = '100px'
    }
})