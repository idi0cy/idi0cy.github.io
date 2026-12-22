
/* #region | Setting up variables */

const firstDraggable = document.querySelector(".expandImageButton.first")
const firstMagnifying = document.querySelector(".magnifyBox.first")
const firstImage = document.querySelector(".docImage.firstImage")
var dragging1 = false
var zoom1 = firstImage.offsetWidth / firstDraggable.offsetWidth / 2

/* #endregion */

firstDraggable.onmousedown = function() {
    dragging1 = true
    firstDraggable.classList.add('expanded')

    firstMagnifying.style.backgroundImage = `url('${firstImage.src}')`
    firstMagnifying.style.backgroundSize = `${firstImage.offsetWidth * zoom1}px ${firstImage.offsetHeight * zoom1}px`

    firstMagnifying.style.width = `${firstDraggable.offsetWidth * zoom1}px`
    firstMagnifying.style.height = `${firstDraggable.offsetHeight * zoom1}px`
    
    firstMagnifying.classList.add('seeing')
    firstPosition = 0
    relocate('first')
}

document.body.onmouseup = function() {
    dragging1 = false
    dragging2 = false

    firstDraggable.classList.remove('expanded')
    firstMagnifying.classList.remove('seeing')
}

function drag(e) {
    let index
    let imageSelector
    if (dragging1) {
        index = 'first'
        imageSelector = 'firstImage'
    }

    let targetImage = document.querySelector(`.docImage.${imageSelector}`)
    let targetDraggable = document.querySelector(`.expandImageButton.${index}`)
    let targetMagnifying = document.querySelector(`.magnifyBox.${index}`)


    if (dragging1 || dragging2) {
        let rect = targetImage.parentNode.getBoundingClientRect()
        let x = e.clientX - rect.left
        let y = e.clientY - rect.top

        x -= targetDraggable.offsetWidth / 2
        y -= targetDraggable.offsetHeight / 2

        if (x > (targetImage.offsetWidth - targetDraggable.offsetWidth + 2)) {
            x = (targetImage.offsetWidth - targetDraggable.offsetWidth + 2)
        }
        if (y > (targetImage.offsetHeight - targetDraggable.offsetHeight + 2)) {
            y = targetImage.offsetHeight - (targetDraggable.offsetHeight) + 2
        }

        if (x < 0) {
            x = 0
        }
        if (y < 0) {
            y = 0
        }

        targetDraggable.style.top = (y + 12) + "px"
        targetDraggable.style.left = (x + 12) + "px"

        if (dragging1) {
            targetMagnifying.style.backgroundPosition = "-" + (x * zoom1) + "px -" + (y * zoom1) + "px"
        }
        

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

function changeZoom(upOrDown, index) {
    let targetDraggable = document.querySelector(`.expandImageButton.${index}`)

    if (upOrDown === "+") {
        if (targetDraggable.offsetWidth < 96) {
            targetDraggable.style.width = `${targetDraggable.offsetWidth + 8}px`
            targetDraggable.style.height = `${targetDraggable.offsetHeight + 8}px`
        }
    } else {
        if (targetDraggable.offsetWidth > 24) {
            targetDraggable.style.width = `${targetDraggable.offsetWidth - 8}px`
            targetDraggable.style.height = `${targetDraggable.offsetHeight - 8}px`
        }
    }

    relocate(index)
}

function relocate(index) {
    let targetImage
    let targetMagnifying = document.querySelector(`.magnifyBox.${index}`)
    let targetDraggable = document.querySelector(`.expandImageButton.${index}`)
    let pertinentPosition

    if (index === 'first') {
        targetImage = firstImage
        pertinentPosition = firstPosition
        zoom1 = firstImage.offsetWidth / targetDraggable.offsetWidth / 2
    }

    if (pertinentPosition === 5) { //Bottom center
        targetMagnifying.style.top = `${targetDraggable.offsetHeight + 16}px`
        targetMagnifying.style.left = `-${(128 - targetDraggable.offsetWidth)/2 + 32}px`
    } else if (pertinentPosition === 1) { // bottom right
        targetMagnifying.style.top = `${targetDraggable.offsetHeight + 16}px`
        targetMagnifying.style.left = `${targetDraggable.offsetWidth + 16}px`
    } else if (pertinentPosition === 3) { //Bottom left
        targetMagnifying.style.top = `${targetDraggable.offsetHeight + 16}px`
        targetMagnifying.style.left = `-${190 + 16}px`
    } else if (pertinentPosition === 0) { //Top right
        targetMagnifying.style.top = `-${190 + 16}px`
        targetMagnifying.style.left = `${targetDraggable.offsetWidth + 16}px`
    } else if (pertinentPosition === 2) { //Top left
        targetMagnifying.style.top = `-${190 + 16}px`
        targetMagnifying.style.left = `-${190 + 16}px`
    } else if (pertinentPosition === 4) { //Top center
        targetMagnifying.style.top = `-${190 + 16}px`
        targetMagnifying.style.left = `-${(128 - targetDraggable.offsetWidth)/2 + 32}px`
    }

    targetMagnifying.style.backgroundImage = `url('${targetImage.src}')`

    if (index === "first") {
        targetMagnifying.style.backgroundSize = `${targetImage.offsetWidth * zoom1}px ${targetImage.offsetHeight * zoom1}px`
        lens1Observer.unobserve(firstMagnifying)
        lens1Observer.observe(firstMagnifying)
    }
}

var firstPosition = 0

const lens1Observer = new IntersectionObserver(
    (lens) => {
        lens.forEach((thing) => {
            if (!thing.isIntersecting) {
                if (firstPosition < 5) {
                    firstPosition += 1
                }
                relocate('first')
            }
        })
    },
    {
        threshold: 1
    }
)
lens1Observer.observe(firstMagnifying)
