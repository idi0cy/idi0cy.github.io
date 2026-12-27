
/* #region | Setting up actual content to feature */
const allFeaturedSetTitles = ['WORLD BUILDING', "STORIES", "VISUAL ARTS", "MUSIC"]

const featuredLoreImageSet = [
    '/images/worldbuilding/cosmology/dimensionality/soySauceBucket.png',
    '/images/worldbuilding/cosmology/dimensionality/soySauceBucket.png',
    '/images/worldbuilding/cosmology/dimensionality/soySauceBucket.png',
    '/images/worldbuilding/cosmology/dimensionality/soySauceBucket.png',
    '/images/worldbuilding/cosmology/dimensionality/soySauceBucket.png'
]
const featuredStoriesImageSet = [
    '/images/worldbuilding/cosmology/dimensionality/manBreaksChains.jpg',
    '/images/worldbuilding/cosmology/dimensionality/manBreaksChains.jpg',
    '/images/worldbuilding/cosmology/dimensionality/manBreaksChains.jpg',
    '/images/worldbuilding/cosmology/dimensionality/manBreaksChains.jpg',
    '/images/worldbuilding/cosmology/dimensionality/manBreaksChains.jpg'
]
const featuredArtImageSet = [
    '/images/worldbuilding/cosmology/dimensionality/soySauceBucket.png',
    '/images/worldbuilding/cosmology/dimensionality/soySauceBucket.png',
    '/images/worldbuilding/cosmology/dimensionality/soySauceBucket.png',
    '/images/worldbuilding/cosmology/dimensionality/soySauceBucket.png',
    '/images/worldbuilding/cosmology/dimensionality/soySauceBucket.png'
]
const featuredMusicImageSet = [
    '/images/worldbuilding/cosmology/dimensionality/manBreaksChains.jpg',
    '/images/worldbuilding/cosmology/dimensionality/manBreaksChains.jpg',
    '/images/worldbuilding/cosmology/dimensionality/manBreaksChains.jpg',
    '/images/worldbuilding/cosmology/dimensionality/manBreaksChains.jpg',
    '/images/worldbuilding/cosmology/dimensionality/manBreaksChains.jpg'
]

const featuredLoreQuoteSet = [
    "Quote example for testing 1",
    "Quote example for testing 1",
    "Quote example for testing 1",
    "Quote example for testing 1",
    "Quote example for testing 1"
]
const featuredStoriesQuoteSet = [
    "The second quote example for testing",
    "The second quote example for testing",
    "The second quote example for testing",
    "The second quote example for testing",
    "The second quote example for testing"
]
const featuredArtQuoteSet = [
    "Quote example for testing 1",
    "Quote example for testing 1",
    "Quote example for testing 1",
    "Quote example for testing 1",
    "Quote example for testing 1"
]
const featuredMusicQuoteSet = [
    "The second quote example for testing",
    "The second quote example for testing",
    "The second quote example for testing",
    "The second quote example for testing",
    "The second quote example for testing"
]

const featuredLoreTextSet = [
    "Wow its some random debug text I'm mkaing up on the spot for the first set",
    "Wow its some random debug text I'm mkaing up on the spot for the first set",
    "Wow its some random debug text I'm mkaing up on the spot for the first set",
    "Wow its some random debug text I'm mkaing up on the spot for the first set",
    "Wow its some random debug text I'm mkaing up on the spot for the first set"
]
const featuredStoriesTextSet = [
    "It's crazy how ALL of these are the exact same",
    "It's crazy how ALL of these are the exact same",
    "It's crazy how ALL of these are the exact same",
    "It's crazy how ALL of these are the exact same",
    "It's crazy how ALL of these are the exact same"
]
const featuredArtTextSet = [
    "Wow its some random debug text I'm mkaing up on the spot for the first set",
    "Wow its some random debug text I'm mkaing up on the spot for the first set",
    "Wow its some random debug text I'm mkaing up on the spot for the first set",
    "Wow its some random debug text I'm mkaing up on the spot for the first set",
    "Wow its some random debug text I'm mkaing up on the spot for the first set"
]
const featuredMusicTextSet = [
    "It's crazy how ALL of these are the exact same",
    "It's crazy how ALL of these are the exact same",
    "It's crazy how ALL of these are the exact same",
    "It's crazy how ALL of these are the exact same",
    "It's crazy how ALL of these are the exact same"
]

const featuredLoreTitleSet = [
    "First Title",
    "First Title",
    "First Title",
    "First Title",
    "First Title"
]
const featuredStoriesTitleSet = [
    "Second Title",
    "Second Title",
    "Second Title",
    "Second Title",
    "Second Title"
]
const featuredArtTitleSet  = [
    "First Title",
    "First Title",
    "First Title",
    "First Title",
    "First Title"
]
const featuredMusicTitleSet = [
    "Second Title",
    "Second Title",
    "Second Title",
    "Second Title",
    "Second Title"
]

/* #endregion */

/* #region | All the other stuff */

var notTransitioning = true
var featureDisplayIndex = 0

const featuredDisplayTextMain = document.querySelector(".featuredDisplayTextMain")
const featuredIndices = document.querySelectorAll(".featuredDisplayIndicator")

const featuredGridItems = document.querySelector(".featuredGrid").children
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
        let targetTitleSet
        if (featureDisplayIndex === 0) {
            targetImageSet = featuredLoreImageSet
            targetQuoteSet = featuredLoreQuoteSet
            targetTextSet = featuredLoreTextSet
            targetTitleSet = featuredLoreTitleSet
        } else if (featureDisplayIndex === 1) {
            targetImageSet = featuredStoriesImageSet
            targetQuoteSet = featuredStoriesQuoteSet
            targetTextSet = featuredStoriesTextSet
            targetTitleSet = featuredStoriesTitleSet
        } else if (featureDisplayIndex === 2) {
            targetImageSet = featuredArtImageSet
            targetQuoteSet = featuredArtQuoteSet
            targetTextSet = featuredArtTextSet
            targetTitleSet = featuredArtTitleSet
        } else if (featureDisplayIndex === 3) {
            targetImageSet = featuredMusicImageSet
            targetQuoteSet = featuredMusicQuoteSet
            targetTextSet = featuredMusicTextSet
            targetTitleSet = featuredMusicTitleSet
        }

        for (let i = 0; i < 5; i++) {
            setTimeout(() => {

                featuredGridItems[i].children[3].style.animation = "none"
                featuredGridItems[i].children[3].offsetHeight
                featuredGridItems[i].children[3].style.animation = null
                featuredGridItems[i].children[3].style.animationPlayState = "running"
                
                /* featuredGridItems[i].children[4].style.animation = "none"
                featuredGridItems[i].children[4].offsetHeight
                featuredGridItems[i].children[4].style.animation = null
                featuredGridItems[i].children[4].style.animationPlayState = "running"

                featuredGridItems[i].children[5].style.animation = "none"
                featuredGridItems[i].children[5].offsetHeight
                featuredGridItems[i].children[5].style.animation = null
                featuredGridItems[i].children[5].style.animationPlayState = "running"

                featuredGridItems[i].children[6].style.animation = "none"
                featuredGridItems[i].children[6].offsetHeight
                featuredGridItems[i].children[6].style.animation = null
                featuredGridItems[i].children[6].style.animationPlayState = "running" */

                setTimeout(() => {
                    featuredGridItems[i].children[1].style.backgroundImage = `url('${targetImageSet[i]}')`
                    featuredGridItems[i].children[2].children[1].innerText = targetTitleSet[i]
                    featuredGridItems[i].children[0].children[0].innerText = `"${targetQuoteSet[i]}"`
                    featuredGridItems[i].children[0].children[1].innerText = `"${targetTextSet[i]}"`
                }, 1000)

            }, Math.floor(Math.random() * 1000))
        }
    }
}

