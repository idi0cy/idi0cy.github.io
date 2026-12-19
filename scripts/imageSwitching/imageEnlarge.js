
const EIcomplex = document.querySelector(".enlargeImageComplex")

function enlargeImage(index) {
    var imageInQuestion = document.querySelector(`.docImage.${index}Image`)

    /* console.log(imageInQuestion.offsetHeight)
    console.log(imageInQuestion.offsetWidth) */

    /* EIcomplex.classList.add('shown') */

    var imageHeight = imageInQuestion.offsetHeight
    var imageWidth = imageInQuestion.offsetWidth

    var fitting = true
    var current = 75

    /* while (fitting) {
        
        imageInQuestion.setAttribute('style', `width:${current}vw;`)
        if (imageInQuestion.offsetHeight > (window.innerHeight * 0.9)) {
            current -= 1
        } else {
           fitting  = false
        }

        if (current < 1) {
            fitting = false
        }

    } */
}

function minimizeImage() {
    console.log("should be minimizing")
}

function organize() {
    if (window.innerHeight > window.innerWidth) {
        console.log("A")
    } else {
        console.log("B")
    }
}

window.addEventListener('resize', organize)

var dragging1 = false
var dragging2 = false

const firstDraggable = document.querySelector(".expandImageButton.first")
const firstMagnifying = document.querySelector(".magnifyBox.first")

const firstImage = document.querySelector(".docImage.firstImage")

/* var zoomLevel = 0.314159 */
var zoomLevel = /* 2.96875 */ firstImage.offsetWidth / firstDraggable.offsetWidth / 2
console.log(firstImage.offsetWidth / firstMagnifying.offsetWidth)

firstDraggable.onmousedown = function() {
    dragging1 = true
    firstDraggable.classList.add('expanded')

    firstMagnifying.style.backgroundImage = `url('${firstImage.src}')`
    firstMagnifying.style.backgroundSize = `${firstImage.offsetWidth * zoomLevel}px ${firstImage.offsetHeight * zoomLevel}px`

    firstMagnifying.style.width = `${firstDraggable.offsetWidth * zoomLevel}px`
    firstMagnifying.style.height = `${firstDraggable.offsetHeight * zoomLevel}px`
    
    
    firstMagnifying.classList.add('seeing')
}
document.body.onmouseup = function() {
    dragging1 = false
    firstDraggable.classList.remove('expanded')
    firstMagnifying.classList.remove('seeing')
}

function drag(e) {
    if (dragging1) {
        let rect = firstImage.parentNode.getBoundingClientRect()
        let x = e.clientX - rect.left
        let y = e.clientY - rect.top

        if (x > (firstImage.offsetWidth - (firstDraggable.offsetWidth / 2.0))) {
            x = (firstImage.offsetWidth - (firstDraggable.offsetWidth / 2.0))
        }
        if (y > (firstImage.offsetHeight - (firstDraggable.offsetHeight / 2.0))) {
            y = firstImage.offsetHeight - (firstDraggable.offsetHeight / 2.0)
        }

        if (x < (firstDraggable.offsetWidth / 2)) {
            x = (firstDraggable.offsetWidth / 2)
        }
        if (y < (firstDraggable.offsetHeight / 2)) {
            y = (firstDraggable.offsetHeight / 2)
        }

        firstDraggable.style.top = y + "px"
        firstDraggable.style.left = x + "px"

        firstMagnifying.style.backgroundPosition = "-" + ((x * zoomLevel) - (firstDraggable.offsetWidth / 2) + 3) + "px -" + ((y * zoomLevel) - (firstDraggable.offsetHeight / 2) + 3) + "px"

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
