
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

var zoomLevel = firstImage.offsetWidth / firstDraggable.offsetWidth / 2

firstDraggable.onmousedown = function() {
    dragging1 = true
    firstDraggable.classList.add('expanded')

    firstMagnifying.style.backgroundImage = `url('${firstImage.src}')`
    firstMagnifying.style.backgroundSize = `${firstImage.offsetWidth * zoomLevel}px ${firstImage.offsetHeight * zoomLevel}px`

    firstMagnifying.style.width = `${firstDraggable.offsetWidth * zoomLevel}px`
    firstMagnifying.style.height = `${firstDraggable.offsetHeight * zoomLevel}px`
    
    
    firstMagnifying.classList.add('seeing')
    position = 0
    relocate()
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

        /* console.log(`${x} | ${y}`) */

        firstDraggable.style.top = (y + 12) + "px"
        firstDraggable.style.left = (x + 12) + "px"

        firstMagnifying.style.backgroundPosition = "-" + (x * zoomLevel) + "px -" + (y * zoomLevel) + "px"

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

    /* zoomLevel = firstImage.offsetWidth / firstDraggable.offsetWidth / 2

    firstMagnifying.style.top = `${firstDraggable.offsetHeight + 16}px`
    firstMagnifying.style.left = `-${(128 - firstDraggable.offsetWidth)/2 + 32}px`

    firstMagnifying.style.backgroundImage = `url('${firstImage.src}')`
    firstMagnifying.style.backgroundSize = `${firstImage.offsetWidth * zoomLevel}px ${firstImage.offsetHeight * zoomLevel}px`

    firstMagnifying.style.width = `${firstDraggable.offsetWidth * zoomLevel}px`
    firstMagnifying.style.height = `${firstDraggable.offsetHeight * zoomLevel}px` */
    relocate()
}

function relocate() {
    console.log(position)
    zoomLevel = firstImage.offsetWidth / firstDraggable.offsetWidth / 2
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
    firstMagnifying.style.backgroundSize = `${firstImage.offsetWidth * zoomLevel}px ${firstImage.offsetHeight * zoomLevel}px`

    firstMagnifying.style.width = `${firstDraggable.offsetWidth * zoomLevel}px`
    firstMagnifying.style.height = `${firstDraggable.offsetHeight * zoomLevel}px`

    lens1Observer.unobserve(firstMagnifying)
    lens1Observer.observe(firstMagnifying)
}

var position = 0

const lens1Observer = new IntersectionObserver(
    (lens) => {
        lens.forEach((thing) => {
            if (!thing.isIntersecting) {
                /* console.log("intersecting") */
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
