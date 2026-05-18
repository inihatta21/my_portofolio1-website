// const buttonWhattsapp = document.querySelector('.whatsapp button')
// const whatsappLogo = document.querySelector('.whatsapp img')

// function viaWhattsapp() {
//     const phoneNumber = '082341596062'
//     const message = 'Halo, saya ingin menghubungi Anda'

//     const urlWhattsapp = 'https://api.whatsapp.com/send?phone=' + phoneNumber  + '&text=' + encodeURIComponent(message)

//     window.open(urlWhattsapp)
// }

// buttonWhattsapp.addEventListener('click', function () {
//     viaWhattsapp()
// })

// whatsappLogo.addEventListener('click', function () {
//     viaWhattsapp()
// })

const hamburger = document.querySelector('.hamburger')

hamburger.addEventListener('click', function () {
    const navbar = document.querySelector('nav')
    const menu = document.querySelector('.menu')
    const container = document.querySelector('.container')
    if (menu.style.display == 'none') {
        navbar.style.backgroundColor = 'black'
        menu.style.display = 'flex'
        container.style.marginTop = '80px'
    }else {
        menu.style.display = 'none'
        navbar.style.backgroundColor = 'transparent'
        container.style.marginTop = '20px'
    }
})


