
var userIgnore = false
var timePassed = false

setTimeout(() => {
    timePassed = true
}, 1000)

function checkPermissions() {
    if (localStorage.getItem('spoilersDisabled')) {
        if (localStorage.getItem('spoilersDisabled') === 'yes') {
            userIgnore = true
        } else {
            userIgnore = false
        }
    } else {
        localStorage.setItem('spoilersDisabled', 'yes')
    }
}

const spoilerBackgroundReal = document.querySelector('.spoilerAlertBackground')

function closeSpoilerPopup() {
    if (timePassed) {
        
        spoilerBackgroundReal.style.animation = 'none'
        spoilerBackgroundReal.offsetHeight
        spoilerBackgroundReal.style.animation = null
        spoilerBackgroundReal.style.animationDirection = 'reverse'
        spoilerBackgroundReal.style.animationPlayState = "running"

        spoilerBackgroundReal.classList.remove('open')
        if (!spoilerBackground.classList.contains("demo")) {
            setTimeout(() => {
                spoilerBackground.remove()
            }, 1000)
        }
        
    }
}

checkPermissions()

const spoilerBackground = document.querySelector('.spoilerAlertBackground')

spoilerBackground.addEventListener('click', function (event) {
    let selection = window.getSelection()
    if (event.target === event.currentTarget && selection.type != 'Range') {
        closeSpoilerPopup()
    }
})

function demoSpoiler() {
    spoilerBackgroundReal.classList.add('open')

    spoilerBackgroundReal.style.animation = 'none'
    spoilerBackgroundReal.offsetHeight
    spoilerBackgroundReal.style.animation = null
    spoilerBackgroundReal.style.animationDirection = 'normal'
}
