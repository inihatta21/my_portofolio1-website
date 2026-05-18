function scrollElement(elementId) {
    let element = document.getElementById(elementId)
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
}

window.addEventListener('scroll', function () {
    const navbar = document.querySelector('nav')
    const navbarActionBackground = document.getElementById('profile')

    if (window.scrollY > navbarActionBackground.offsetTop) {
        navbar.style.backgroundColor = 'black'
    } else {
        navbar.style.backgroundColor = 'transparent'
    }
})

const scrollDown = document.querySelector('.intro-action')
const scrollDown1 = document.querySelector('.intro-action h3')
const about = document.getElementsByTagName('a')

scrollDown.addEventListener('click', function () {
    scrollElement('profile')
})

const sosmed = document.querySelectorAll('.Contact-img span')

function goToMySosmed(e) {
    if (e == 0) {
        window.location.href = 'https://web.facebook.com/marco.olef.5'
    } else if (e == 1) {
        window.location.href = 'https://twitter.com/MarcoOlef'
    } else if (e == 2) {
        window.location.href = 'https://www.instagram.com/hatta_olef/'
    }
}

sosmed[0].addEventListener('click', function () {
    goToMySosmed(0)
})
sosmed[1].addEventListener('click', function () {
    goToMySosmed(1)
})
sosmed[2].addEventListener('click', function () {
    goToMySosmed(2)
})

const hamburger = document.querySelector('.hamburger')

hamburger.addEventListener('click', function () {
    const navbar = document.querySelector('nav')
    const menu = document.querySelector('.menu')
    if (menu.style.display == 'none') {
        navbar.style.backgroundColor = 'black'
        menu.style.display = 'flex'
    }else {
        menu.style.display = 'none'
        navbar.style.backgroundColor = 'transparent'
    }
})