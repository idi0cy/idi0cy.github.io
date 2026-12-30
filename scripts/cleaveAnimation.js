
var firstFakeoutCleaved = false

const cleaveUp_1 = document.querySelector(".cleaveChildFirst")
const cleaveDown_1 = document.querySelector(".cleaveChildSecond")

function cleave(index) {
    let targetFakeoutCleaved
    let targetCleaveUp
    let targetCleaveDown
    if (index === 0) {
        targetCleaveUp = cleaveUp_1
        targetCleaveDown = cleaveDown_1
        targetFakeoutCleaved = firstFakeoutCleaved
        firstFakeoutCleaved = true
    } else if (index === 1) {
        //idk like just capture the other variables needed in this here side of the function

    }

    if (!targetFakeoutCleaved) {
        //set animation for up part
        targetCleaveUp.style.animation = "cleaveUp 2s ease 0.5s normal 1 forwards"
        targetCleaveDown.style.animation = "cleaveDown 2s ease 0.5s normal 1 forwards"

    }
}

const cleavableObserver = new IntersectionObserver(
    (elements) => {
        let count = 0
        elements.forEach((cleavable) => {
            if (cleavable.isIntersecting) {
                cleave(count)
            }
            count += 1
        })
    },
    {
        threshold: 1
    }
)
cleavableObserver.observe(cleaveUp_1)
