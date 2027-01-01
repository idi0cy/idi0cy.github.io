
var firstFakeoutCleaved = false // Must be false to work properly
var secondFakeoutCleaved = false
var thirdFakeoutCleaved = false

const cleaveUp_1 = document.querySelector(".cleaveChildFirst")
const cleaveDown_1 = document.querySelector(".cleaveChildSecond")
const cleavedBorderTop_1 = document.querySelector(".cleavedBorderTop")
const cleavedBorderBottom_1 = document.querySelector(".cleavedBorderBottom")
const creditCleaver_1 = document.querySelector(".creditCleaver.first")
const profileReveal_1 = document.querySelector(".profileReveal")

const cleaveUp_2 = document.querySelector(".cleaveChildFirst.second")
const cleaveDown_2 = document.querySelector(".cleaveChildSecond.second")
const cleavedBorderTop_2 = document.querySelector(".cleavedBorderTop.second")
const cleavedBorderBottom_2 = document.querySelector(".cleavedBorderBottom.second")
const creditCleaver_2 = document.querySelector(".creditCleaver.second")
const profileReveal_2 = document.querySelector(".profileReveal.second")

const cleaveUp_3 = document.querySelector(".cleaveChildFirst.third")
const cleaveDown_3 = document.querySelector(".cleaveChildSecond.third")
const cleavedBorderTop_3 = document.querySelector(".cleavedBorderTop.third")
const cleavedBorderBottom_3 = document.querySelector(".cleavedBorderBottom.third")
const creditCleaver_3 = document.querySelector(".creditCleaver.third")
const profileReveal_3 = document.querySelector(".profileReveal.third")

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
        targetCleaveUp = cleaveUp_2
        targetCleaveDown = cleaveDown_2
        targetBorderTop = cleavedBorderTop_2
        targetBorderBottom = cleavedBorderBottom_2
        targetCleaver = creditCleaver_2
        targetProfileReveal = profileReveal_2
        targetFakeoutCleaved = secondFakeoutCleaved

        secondFakeoutCleaved = true
    } else if (index === 2) {
        targetCleaveUp = cleaveUp_3
        targetCleaveDown = cleaveDown_3
        targetBorderTop = cleavedBorderTop_3
        targetBorderBottom = cleavedBorderBottom_3
        targetCleaver = creditCleaver_3
        targetProfileReveal = profileReveal_3
        targetFakeoutCleaved = thirdFakeoutCleaved

        thirdFakeoutCleaved = true
    }

    if (!targetFakeoutCleaved) {
        targetCleaver.style.animation = "startSlicing 1s cubic-bezier(.21,.41,.53,-0.25) .5s normal 1 forwards"
        targetCleaveUp.style.animation = "cleaveUp 2s ease 2.25s normal 1 forwards"
        targetCleaveDown.style.animation = "cleaveDown 2s ease 2.25s normal 1 forwards"
        targetBorderBottom.style.animation = "appearBorder 0.5s ease 1.75s normal 1 forwards"
        targetBorderTop.style.animation = "appearBorder 0.5s ease 1.75s normal 1 forwards"
        targetProfileReveal.style.animation = "revealProfile 2s cubic-bezier(.73,.31,.22,1) 3.25s normal 1 forwards"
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

const cleavableObserver2 = new IntersectionObserver (
    (elements) => {
        elements.forEach((cleavable) => {
            if (cleavable.isIntersecting) {
                cleave(1)
            }
        })
    },
    {
        threshold:1
    }
)
cleavableObserver2.observe(cleaveUp_2)

const cleavableObserver3 = new IntersectionObserver (
    (elements) => {
        elements.forEach((cleavable) => {
            if (cleavable.isIntersecting) {
                cleave(2)
            }
        })
    },
    {
        threshold:1
    }
)
cleavableObserver3.observe(cleaveUp_3)
