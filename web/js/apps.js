const mobileBar = document.getElementById('mobile-menu-bar')
const mobileMenu = document.querySelector('.mobile-menu')
const themecb = document.getElementById('toggle-theme')
const themeHTML = document.querySelector('html')
const seeTheme = () => {
    if (themecb.checked) {
        themeHTML.setAttribute('class', 'dark')
        localStorage.setItem("lastTheme", "dark")
    } else {
        themeHTML.setAttribute('class', 'light')
        localStorage.setItem("lastTheme", "light")
    }
}

themecb.addEventListener('click', () => {
    seeTheme()
})

mobileBar.addEventListener('click', (e) => {
    e.stopPropagation()
    mobileMenu.classList.toggle('invisible')
})

document.addEventListener('click', () => {
    mobileMenu.classList.add('invisible')
})

window.addEventListener('load', function(){
    let state = localStorage.getItem("lastTheme");
    if (state === 'dark') themecb.checked = true
    seeTheme()

    if (typeof Swiper !== "undefined") {
        new Swiper('.swiper', {
            loop: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
        });
    }

    if (typeof AOS !== "undefined") {
        AOS.init({once: true, duration: 500});
    }

    const splash = document.getElementById('splash-loading')
    splash.classList.add('hidden')
    setTimeout(function(){
        splash.remove()
    }, 1000)
})