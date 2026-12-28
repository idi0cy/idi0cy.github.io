/* #region | Setting up actual content to feature */
const allFeaturedSetTitles = ['WORLD BUILDING', "STORIES", "VISUAL ARTS", "SOUND DESIGN"]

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

// text sets are just another way of saying descriptions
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

const featuredLoreFlybySet = [
    "Generic Flyby Text| - |This is the first one!| - |Please Save Me From Whitespace| - |",
    "Generic Flyby Text| - |This is the first one!| - |Please Save Me From Whitespace| - |",
    "Generic Flyby Text| - |This is the first one!| - |Please Save Me From Whitespace| - |",
    "Generic Flyby Text| - |This is the first one!| - |Please Save Me From Whitespace| - |",
    "Generic Flyby Text| - |This is the first one!| - |Please Save Me From Whitespace| - |"
]
const featuredStoriesFlybySet = [
    "Sequential Flyby Text| - |What Comes After First?| - | That's Right! Second!| - | I'm Totally Not Patronizing You| - |",
    "Sequential Flyby Text| - |What Comes After First?| - | That's Right! Second!| - | I'm Totally Not Patronizing You| - |",
    "Sequential Flyby Text| - |What Comes After First?| - | That's Right! Second!| - | I'm Totally Not Patronizing You| - |",
    "Sequential Flyby Text| - |What Comes After First?| - | That's Right! Second!| - | I'm Totally Not Patronizing You| - |",
    "Sequential Flyby Text| - |What Comes After First?| - | That's Right! Second!| - | I'm Totally Not Patronizing You| - |"
]
const featuredArtFlybySet = [
    "Generic Flyby Text| - |This is the first one!| - |Please Save Me From Whitespace| - |",
    "Generic Flyby Text| - |This is the first one!| - |Please Save Me From Whitespace| - |",
    "Generic Flyby Text| - |This is the first one!| - |Please Save Me From Whitespace| - |",
    "Generic Flyby Text| - |This is the first one!| - |Please Save Me From Whitespace| - |",
    "Generic Flyby Text| - |This is the first one!| - |Please Save Me From Whitespace| - |"
]
const featuredMusicFlybySet = [
    "Sequential Flyby Text| - |What Comes After First?| - | That's Right! Second!| - | I'm Totally Not Patronizing You| - |",
    "Sequential Flyby Text| - |What Comes After First?| - | That's Right! Second!| - | I'm Totally Not Patronizing You| - |",
    "Sequential Flyby Text| - |What Comes After First?| - | That's Right! Second!| - | I'm Totally Not Patronizing You| - |",
    "Sequential Flyby Text| - |What Comes After First?| - | That's Right! Second!| - | I'm Totally Not Patronizing You| - |",
    "Sequential Flyby Text| - |What Comes After First?| - | That's Right! Second!| - | I'm Totally Not Patronizing You| - |"
]

const actualLoreLinks = [
    "/pages/worldbuilding/lore/interbranchCommitteeWB.html",
    "/pages/worldbuilding/lore/interbranchCommitteeWB.html",
    "/pages/worldbuilding/lore/interbranchCommitteeWB.html",
    "/pages/worldbuilding/lore/interbranchCommitteeWB.html",
    "/pages/worldbuilding/lore/interbranchCommitteeWB.html"
]
const actualStoriesLinks = [
    "/pages/worldbuilding/cosmology/noosphereWB.html",
    "/pages/worldbuilding/cosmology/noosphereWB.html",
    "/pages/worldbuilding/cosmology/noosphereWB.html",
    "/pages/worldbuilding/cosmology/noosphereWB.html",
    "/pages/worldbuilding/cosmology/noosphereWB.html"
]
const actualArtLinks = [
    "/pages/worldbuilding/lore/interbranchCommitteeWB.html",
    "/pages/worldbuilding/lore/interbranchCommitteeWB.html",
    "/pages/worldbuilding/lore/interbranchCommitteeWB.html",
    "/pages/worldbuilding/lore/interbranchCommitteeWB.html",
    "/pages/worldbuilding/lore/interbranchCommitteeWB.html",
]
const actualMusicLinks = [
    "/pages/worldbuilding/cosmology/noosphereWB.html",
    "/pages/worldbuilding/cosmology/noosphereWB.html",
    "/pages/worldbuilding/cosmology/noosphereWB.html",
    "/pages/worldbuilding/cosmology/noosphereWB.html",
    "/pages/worldbuilding/cosmology/noosphereWB.html"
]

/* #endregion */

/* #region | All the other stuff */

var notTransitioning = true
var randomOneTimeThingThatWillBeUsedOneTime = true
var featureDisplayIndex = 0

const featuredDisplayTextMain = document.querySelector(".featuredDisplayTextMain")
const featuredIndices = document.querySelectorAll(".featuredDisplayIndicator")

const featuredGridItems = document.querySelector(".featuredGrid").children

/* #endregion */

function switchFeatureDisplay(orientation, autoPlay) {
    if (!autoPlay) {
        randomOneTimeThingThatWillBeUsedOneTime = false
    }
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
        } else {
            featuredDisplayTextMain.style.animation = "none"
            featuredDisplayTextMain.offsetHeight
            featuredDisplayTextMain.style.animation = null
            featuredDisplayTextMain.style.animationDirection = "normal"
            featuredDisplayTextMain.style.animationPlayState = "running"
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
        let targetFlybySet
        if (featureDisplayIndex === 0) {
            targetImageSet = featuredLoreImageSet
            targetQuoteSet = featuredLoreQuoteSet
            targetTextSet = featuredLoreTextSet
            targetTitleSet = featuredLoreTitleSet
            targetFlybySet = featuredLoreFlybySet
        } else if (featureDisplayIndex === 1) {
            targetImageSet = featuredStoriesImageSet
            targetQuoteSet = featuredStoriesQuoteSet
            targetTextSet = featuredStoriesTextSet
            targetTitleSet = featuredStoriesTitleSet
            targetFlybySet = featuredStoriesFlybySet
        } else if (featureDisplayIndex === 2) {
            targetImageSet = featuredArtImageSet
            targetQuoteSet = featuredArtQuoteSet
            targetTextSet = featuredArtTextSet
            targetTitleSet = featuredArtTitleSet
            targetFlybySet = featuredArtFlybySet
        } else if (featureDisplayIndex === 3) {
            targetImageSet = featuredMusicImageSet
            targetQuoteSet = featuredMusicQuoteSet
            targetTextSet = featuredMusicTextSet
            targetTitleSet = featuredMusicTitleSet
            targetFlybySet = featuredMusicFlybySet
        }

        let order = scramble([0,1,2,3,4])

        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                featuredGridItems[i].children[3].style.animation = "none"
                featuredGridItems[i].children[3].offsetHeight
                featuredGridItems[i].children[3].style.animation = null
                featuredGridItems[i].children[3].style.animationPlayState = "running"
                setTimeout(() => {
                    featuredGridItems[i].children[1].style.backgroundImage = `url('${targetImageSet[i]}')`
                    featuredGridItems[i].children[2].children[1].innerText = targetTitleSet[i]
                    featuredGridItems[i].children[0].children[0].innerText = `"${targetQuoteSet[i]}"`
                    featuredGridItems[i].children[0].children[1].innerText = `"${targetTextSet[i]}"`
                    featuredGridItems[i].children[2].children[0].children[0].innerText = `${targetFlybySet[i]}`
                    featuredGridItems[i].children[2].children[0].children[1].innerText = `${targetFlybySet[i]}`
                    featuredGridItems[i].children[2].children[2].children[0].innerText = `${targetFlybySet[i]}`
                    featuredGridItems[i].children[2].children[2].children[1].innerText = `${targetFlybySet[i]}`
                }, 1000)
            }, (order[i] * 300))
        }
    }
}

function weirdRhythmThing() {
    if (randomOneTimeThingThatWillBeUsedOneTime) {
        setTimeout(() => {
            switchFeatureDisplay("+", true)
            weirdRhythmThing()
        }, 10000)
    }
}
weirdRhythmThing()

function scramble(list) {
    let output = list
    for (let i = output.length - 1; i > 0; i--) { //iterates for each item in the list
        var random = Math.floor(Math.random() * (i+1)) //generates a random index based on how much iterations are left
        var placeholder = output[i] //holds the value of the original list at the randomly generated iteration
        output[i] = output[random] // changes the old list's last index to the randomly outputted one from the old list
        output[random] = placeholder // replaces the randomly made one with the saved position to effectively switch them
    } //overall the algorithm picks random items to swap places with each index in descending order
    //result is a randomized list from the original
    return output
}

function moveElsewhere(index) {
    let targetLinkSet
    if (featureDisplayIndex === 0) {
        targetLinkSet = actualLoreLinks
    } else if (featureDisplayIndex === 1) {
        targetLinkSet = actualStoriesLinks
    } else if (featureDisplayIndex === 2) {
        targetLinkSet = actualArtLinks
    } else if (featureDisplayIndex === 3) {
        targetLinkSet = actualMusicLinks
    }
    window.location.href = targetLinkSet[index]
}

switchFeatureDisplay("hahahahalmao you can't interpret this", true)
