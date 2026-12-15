function foldSection_type2(selector) {
    let foldingContent = document.querySelector(`.foldingContent.${selector}`)
    let contentFoldWrapper = document.querySelector(`.foldingContent.${selector} > .contentFoldWrapper`)
    let foldingArrow = document.querySelector(`.foldingArrowContainer.${selector}`)

    if (foldingContent.classList.contains('open')) {
        foldingContent.classList.remove('open')
        contentFoldWrapper.classList.remove('open')
        foldingArrow.classList.remove('open')
    } else {
        foldingContent.classList.add('open')
        contentFoldWrapper.classList.add('open')
        foldingArrow.classList.add('open')
    }
}

var windowSizeX = 0
var windowSizeY = window.innerHeight

const fontNode = document.querySelector(".foldingSection")
var thingy = window.getComputedStyle(fontNode, null).getPropertyValue('font-size')
var fontSize = parseFloat(thingy)

var targetFontSize = 0

function calculateCorrectStyles() {
    fontSize = parseFloat(fontSize)
    console.log(fontSize)
}
window.addEventListener('resize', calculateCorrectStyles)
