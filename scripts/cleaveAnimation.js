
var firstFakeoutCleaved = false // Must be false to work properly

const cleaveUp_1 = document.querySelector(".cleaveChildFirst")
const cleaveDown_1 = document.querySelector(".cleaveChildSecond")
const cleavedBorderTop_1 = document.querySelector(".cleavedBorderTop")
const cleavedBorderBottom_1 = document.querySelector(".cleavedBorderBottom")
const creditCleaver_1 = document.querySelector(".creditCleaver.first")
const profileReveal_1 = document.querySelector(".profileReveal")

function cleave(index) {
    let targetFakeoutCleaved
    let targetCleaveUp
    let targetCleaveDown
    let targetBorderBottom
    let targetBorderTop
    let targetCleaver
    let targetProfileReveal
    if (index === 0) {
        targetCleaveUp = cleaveUp_1
        targetCleaveDown = cleaveDown_1
        targetBorderTop = cleavedBorderTop_1
        targetBorderBottom = cleavedBorderBottom_1
        targetCleaver = creditCleaver_1
        targetProfileReveal = profileReveal_1
        targetFakeoutCleaved = firstFakeoutCleaved
        
        firstFakeoutCleaved = true
    } else if (index === 1) {
        
    }


    if (!targetFakeoutCleaved) {
        targetCleaver.style.animation = "startSlicing 2s cubic-bezier(.21,.41,.53,-0.25) .5s normal 1 forwards"
        targetCleaveUp.style.animation = "cleaveUp 2s ease 3.25s normal 1 forwards"
        targetCleaveDown.style.animation = "cleaveDown 2s ease 3.25s normal 1 forwards"
        targetBorderBottom.style.animation = "appearBorder 0.5s ease 2.75s normal 1 forwards"
        targetBorderTop.style.animation = "appearBorder 0.5s ease 2.75s normal 1 forwards"
        targetProfileReveal.style.animation = "revealProfile 2s cubic-bezier(.73,.31,.22,1) 4.25s normal 1 forwards"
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
