
/* #region | Setting up variables */

const firstDraggable = document.querySelector(".expandImageButton.first")
const firstMagnifying = document.querySelector(".magnifyBox.first")
const firstImage = document.querySelector(".docImage.firstImage")
var dragging1 = false
var zoom1 = firstImage.offsetWidth / firstDraggable.offsetWidth / 2


const secondDraggable = document.querySelector(".expandImageButton.second")
const secondMagnifying = document.querySelector(".magnifyBox.second")
const secondImage = document.querySelector(".docImage.firstImage")
var dragging2 = false
var zoom2 = secondImage.offsetWidth / secondDraggable.offsetWidth / 2

/* #endregion */

firstDraggable.onmousedown = function() {
    dragging1 = true
    firstDraggable.classList.add('expanded')

    firstMagnifying.style.backgroundImage = `url('${firstImage.src}')`
    firstMagnifying.style.backgroundSize = `${firstImage.offsetWidth * zoom1}px ${firstImage.offsetHeight * zoom1}px`

    firstMagnifying.style.width = `${firstDraggable.offsetWidth * zoom1}px`
    firstMagnifying.style.height = `${firstDraggable.offsetHeight * zoom1}px`
    
    firstMagnifying.classList.add('seeing')
    position = 0
    relocate()
}
secondDraggable.onmousedown = function() {
    dragging2 = true
    secondDraggable.classList.add('expanded')

    secondMagnifying.style.backgroundImage = `url('${secondImage.src}')`
    secondMagnifying.style.backgroundSize = `${secondImage.offsetWidth * zoom2}px ${secondImage.offsetHeight * zoom2}px`

    secondMagnifying.style.width = `${secondDraggable.offsetWidth * zoom2}px`
    secondMagnifying.style.height = `${secondDraggable.offsetHeight * zoom2}px`

    secondMagnifying.classList.add('seeing')

    //position variable settting or whatever
    //relocation function still hasn't been changed btw
}

document.body.onmouseup = function() {
    dragging1 = false
    dragging2 = false

    firstDraggable.classList.remove('expanded')
    firstMagnifying.classList.remove('seeing')
    secondDraggable.classList.remove('expanded')
    secondMagnifying.classList.remove('seeing')
}

function drag(e) {
    if (dragging1) {
        let rect = firstImage.parentNode.getBoundingClientRect()
        let x = e.clientX - rect.left
        let y = e.clientY - rect.top

        x -= firstDraggable.offsetWidth / 2
        y -= firstDraggable.offsetHeight / 2

        if (x > (firstImage.offsetWidth - firstDraggable.offsetWidth + 2)) {
            x = (firstImage.offsetWidth - firstDraggable.offsetWidth + 2)
        }
        if (y > (firstImage.offsetHeight - firstDraggable.offsetHeight + 2)) {
            y = firstImage.offsetHeight - (firstDraggable.offsetHeight) + 2
        }

        if (x < 0) {
            x = 0
        }
        if (y < 0) {
            y = 0
        }

        firstDraggable.style.top = (y + 12) + "px"
        firstDraggable.style.left = (x + 12) + "px"

        firstMagnifying.style.backgroundPosition = "-" + (x * zoom1) + "px -" + (y * zoom1) + "px"

        if (window.getSelection) {
            if (window.getSelection().empty) {
                window.getSelection().empty();
            } else if (window.getSelection().removeAllRanges) {
                window.getSelection().removeAllRanges();
            }
        } else if (document.selection) {
            document.selection.empty();
        }
    }
}

firstImage.parentNode.addEventListener('mousemove', (e) => drag(e))

function changeZoom(upOrDown) {
    if (upOrDown === "+") {
        if (firstDraggable.offsetWidth < 96) {
            firstDraggable.style.width = `${firstDraggable.offsetWidth + 8}px`
            firstDraggable.style.height = `${firstDraggable.offsetHeight + 8}px`
        }
    } else {
        if (firstDraggable.offsetWidth > 24) {
            firstDraggable.style.width = `${firstDraggable.offsetWidth - 8}px`
            firstDraggable.style.height = `${firstDraggable.offsetHeight - 8}px`
        }
    }

    relocate()
}

function relocate() {
    console.log(position)
    zoom1 = firstImage.offsetWidth / firstDraggable.offsetWidth / 2
    if (position === 5) { //Bottom center
        firstMagnifying.style.top = `${firstDraggable.offsetHeight + 16}px`
        firstMagnifying.style.left = `-${(128 - firstDraggable.offsetWidth)/2 + 32}px`
    } else if (position === 1) { // bottom right
        firstMagnifying.style.top = `${firstDraggable.offsetHeight + 16}px`
        firstMagnifying.style.left = `${firstDraggable.offsetWidth + 16}px`
    } else if (position === 3) { //Bottom left
        firstMagnifying.style.top = `${firstDraggable.offsetHeight + 16}px`
        firstMagnifying.style.left = `-${190 + 16}px`
    } else if (position === 0) { //Top right
        firstMagnifying.style.top = `-${190 + 16}px`
        firstMagnifying.style.left = `${firstDraggable.offsetWidth + 16}px`
    } else if (position === 2) { //Top left
        firstMagnifying.style.top = `-${190 + 16}px`
        firstMagnifying.style.left = `-${190 + 16}px`
    } else if (position === 4) { //Top center
        firstMagnifying.style.top = `-${190 + 16}px`
        firstMagnifying.style.left = `-${(128 - firstDraggable.offsetWidth)/2 + 32}px`
    }

    firstMagnifying.style.backgroundImage = `url('${firstImage.src}')`
    firstMagnifying.style.backgroundSize = `${firstImage.offsetWidth * zoom1}px ${firstImage.offsetHeight * zoom1}px`

    firstMagnifying.style.width = `${firstDraggable.offsetWidth * zoom1}px`
    firstMagnifying.style.height = `${firstDraggable.offsetHeight * zoom1}px`

    lens1Observer.unobserve(firstMagnifying)
    lens1Observer.observe(firstMagnifying)
}

var position = 0

const lens1Observer = new IntersectionObserver(
    (lens) => {
        lens.forEach((thing) => {
            if (!thing.isIntersecting) {
                if (position < 5) {
                    position += 1
                }
                console.log(position)
                relocate()
            } else {
                
            }
        })
    },
    {
        threshold: 1
    }
)
lens1Observer.observe(firstMagnifying)
