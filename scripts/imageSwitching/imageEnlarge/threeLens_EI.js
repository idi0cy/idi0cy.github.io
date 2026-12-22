
//This should hypothetically work

/* #region | Setting up variables */

const firstDraggable = document.querySelector(".expandImageButton.first")
const firstMagnifying = document.querySelector(".magnifyBox.first")
const firstImage = document.querySelector(".docImage.firstImage")
var dragging1 = false
var zoom1 = firstImage.offsetWidth / firstDraggable.offsetWidth / 2

const secondDraggable = document.querySelector(".expandImageButton.second")
const secondMagnifying = document.querySelector(".magnifyBox.second")
const secondImage = document.querySelector(".docImage.secondImage")
var dragging2 = false
var zoom2 = secondImage.offsetWidth / secondDraggable.offsetWidth / 2

const thirdDraggable = document.querySelector(".expandImageButton.third")
const thirdMagnifying = document.querySelector(".magnifyBox.third")
const thirdImage = document.querySelector(".docImage.thirdImage")
var dragging3 = false
var zoom3 = thirdImage.offsetWidth / thirdDraggable.offsetWidth / 2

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
secondDraggable.onmousedown = function() {
    dragging2 = true
    secondDraggable.classList.add('expanded')

    secondMagnifying.style.backgroundImage = `url('${secondImage.src}')`
    secondMagnifying.style.backgroundSize = `${secondImage.offsetWidth * zoom2}px ${secondImage.offsetHeight * zoom2}px`

    secondMagnifying.style.width = `${secondDraggable.offsetWidth * zoom2}px`
    secondMagnifying.style.height = `${secondDraggable.offsetHeight * zoom2}px`

    secondMagnifying.classList.add('seeing')

    secondPosition = 0
    relocate('second')
}
thirdDraggable.onmousedown = function() {
    dragging3 = true
    thirdDraggable.classList.add("expanded")

    thirdMagnifying.style.backgroundImage = `url('${thirdImage.src}')`
    thirdMagnifying.style.backgroundSize = `${thirdImage.offsetWidth * zoom3}px ${thirdImage.offsetHeight * zoom3}px`

    thirdMagnifying.style.width = `${thirdDraggable.offsetWidth * zoom3}px`
    thirdMagnifying.style.height = `${thirdDraggable.offsetHeight * zoom3}px`

    thirdMagnifying.classList.add('seeing')
    thirdPosition = 0
    relocate("third")
}

document.body.onmouseup = function() {
    dragging1 = false
    dragging2 = false
    dragging3 = false

    firstDraggable.classList.remove('expanded')
    firstMagnifying.classList.remove('seeing')
    secondDraggable.classList.remove('expanded')
    secondMagnifying.classList.remove('seeing')
    thirdDraggable.classList.remove('expanded')
    thirdMagnifying.classList.remove('seeing')
}

function drag(e) {
    let index
    let imageSelector
    if (dragging1) {
        index = 'first'
        imageSelector = 'firstImage'
    } else if (dragging2) {
        index = 'second'
        imageSelector = 'secondImage'
    } else if (dragging3) {
        index = 'third'
        imageSelector = 'thirdImage'
    }

    let targetImage = document.querySelector(`.docImage.${imageSelector}`)
    let targetDraggable = document.querySelector(`.expandImageButton.${index}`)
    let targetMagnifying = document.querySelector(`.magnifyBox.${index}`)

    if (dragging1 || dragging2 || dragging3) {
        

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
        } else if (dragging2) {
            targetMagnifying.style.backgroundPosition = "-" + (x * zoom2) + "px -" + (y * zoom2) + "px"
        } else if (dragging3) {
            targetMagnifying.style.backgroundPosition = "-" + (x * zoom3) + "px -" + (y * zoom3) + "px"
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
secondImage.parentNode.addEventListener('mousemove', (e) => drag(e))
thirdImage.parentNode.addEventListener('mousemove', (e) => drag(e))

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
    } else if (index === 'second') {
        targetImage = secondImage
        pertinentPosition = secondPosition
        zoom2 = secondImage.offsetWidth / targetDraggable.offsetWidth / 2
    } else if (index === 'third') {
        targetImage = thirdImage
        pertinentPosition = thirdPosition
        zoom3 = thirdImage.offsetWidth / targetDraggable.offsetWidth / 2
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
    } else if (index === "second") {
        targetMagnifying.style.backgroundSize = `${targetImage.offsetWidth * zoom2}px ${targetImage.offsetHeight * zoom2}px`
        lens2Observer.unobserve(secondMagnifying)
        lens2Observer.observe(secondMagnifying)
    } else if (index === "third") {
        targetMagnifying.style.backgroundSize = `${targetImage.offsetWidth * zoom3}px ${targetImage.offsetHeight * zoom3}px`
        lens3Observer.unobserve(thirdMagnifying)
        lens3Observer.observe(thirdMagnifying)
    }
}

var firstPosition = 0
var secondPosition = 0
var thirdPosition = 0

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

const lens2Observer = new IntersectionObserver(
    (lens) => {
        lens.forEach((thing) => {
            if (!thing.isIntersecting) {
                if (secondPosition < 5) {
                    secondPosition += 1
                }
                relocate('second')
            }
        })
    },
    {
        threshold: 1
    }
)
lens2Observer.observe(secondMagnifying)

const lens3Observer = new IntersectionObserver(
    (lens) => {
        lens.forEach((thing) => {
            if (!thing.isIntersecting) {
                if (thirdPosition < 5) {
                    thirdPosition += 1
                }
                relocate("third")
            }
        })
    },
    {
        threshold: 1
    }
)
lens3Observer.observe(thirdMagnifying)
