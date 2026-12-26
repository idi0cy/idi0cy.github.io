
/* #region | Setting up actual content to feature */
const allFeaturedSetTitles = ['WORLD BUILDING', "STORIES", "VISUAL ARTS", "MUSIC"]

const featuredLoreImageSet = []
const featuredStoriesImageSet = []
const featuredArtImageSet = []
const featuredMusicImageSet = []

const featuredLoreQuoteSet = []
const featuredStoriesQuoteSet = []
const featuredArtQuoteSet = []
const featuredMusicQuoteSet = []

const featuredLoreTextSet = []
const featuredStoriesTextSet = []
const featuredArtTextSet = []
const featuredMusicTextSet = []

const featuredLoreTitleSet = []
const featuredStoriesTitleSet = []
const featuredArtTitleSet  = []
const featuredMusicTitleSet = []

/* #endregion */

/* #region | All the other stuff */

var notTransitioning = true
var featureDisplayIndex = 0

const featuredDisplayTextMain = document.querySelector(".featuredDisplayTextMain")
const featuredIndices = document.querySelectorAll(".featuredDisplayIndicator")

const featuredGridItems = document.querySelector(".featuredGrid").childNodes
console.log(featuredGridItems)

/* #endregion */

function switchFeatureDisplay(orientation) {    
    /* Need to sequentially start applying a blur filter over all of the grid items and stuff */

    if (notTransitioning) {
        notTransitioning = false
        setTimeout(()=> {
            notTransitioning = true
        }, 2250)

        if (orientation === "+") {
            featuredDisplayTextMain.style.animation = "none"
            featuredDisplayTextMain.offsetHeight
            featuredDisplayTextMain.style.animation = null
            featuredDisplayTextMain.style.animationDirection = "reverse"
            featuredDisplayTextMain.style.animationPlayState = "running"

            if (featureDisplayIndex < 3) {
                featureDisplayIndex += 1
            } else {
                featureDisplayIndex = 0
            }
        } else if (orientation === "-") {
            featuredDisplayTextMain.style.animation = "none"
            featuredDisplayTextMain.offsetHeight
            featuredDisplayTextMain.style.animation = null
            featuredDisplayTextMain.style.animationDirection = "normal"
            featuredDisplayTextMain.style.animationPlayState = "running"

            if (featureDisplayIndex > 0) {
                featureDisplayIndex -= 1
            } else {
                featureDisplayIndex = 3
            }
        }

        setTimeout(() => {
            featuredDisplayTextMain.innerText = allFeaturedSetTitles[featureDisplayIndex]
        }, 1000)

        featuredIndices.forEach((indicator) => {
            indicator.classList.remove("active")
        })
        featuredIndices[featureDisplayIndex].classList.add("active")

        let targetImageSet
        let targetQuoteSet
        let targetTextSet
        if (featureDisplayIndex === 0) {
            targetImageSet = featuredLoreImageSet
            targetQuoteSet = featuredLoreQuoteSet
            targetTextSet = featuredLoreTextSet
        } else if (featureDisplayIndex === 1) {
            targetImageSet = featuredStoriesImageSet
            targetQuoteSet = featuredStoriesQuoteSet
            targetTextSet = featuredStoriesTextSet
        } else if (featureDisplayIndex === 2) {
            targetImageSet = featuredArtImageSet
            targetQuoteSet = featuredArtQuoteSet
            targetTextSet = featuredArtTextSet
        } else if (featureDisplayIndex === 3) {
            targetImageSet = featuredMusicImageSet
            targetQuoteSet = featuredMusicQuoteSet
            targetTextSet = featuredMusicTextSet
        }

        
    }
}

