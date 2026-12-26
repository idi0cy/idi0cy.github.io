
/* #region | Setting up actual content to feature */
const allFeaturedSetTitles = ['LORE', "STORIES", "VISUAL ARTS", "MUSIC"]
const featuredLoreImageSet = []
const featuredStoriesImageSet = []
const featuredArtImageSet = []
const featuredMusicImageSet = []

/* #endregion */

/* #region | All the other stuff */

var featureDisplayIndex = 0

const featuredDisplayTextMain = document.querySelector(".featuredDisplayTextMain")
console.log(featuredDisplayTextMain)

/* #endregion */

function switchFeatureDisplay(orientation) {    
    /* Need to sequentially start applying a blur filter over all of the grid items and stuff */

    if (orientation === "+") {
        featuredDisplayTextMain.style.animation = "none"
        featuredDisplayTextMain.offsetHeight
        featuredDisplayTextMain.style.animation = null
        featuredDisplayTextMain.style.animationDirection = "reverse"
        featuredDisplayTextMain.style.animationPlayState = "running"
    } else if (orientation === "-") {
        featuredDisplayTextMain.style.animation = "none"
        featuredDisplayTextMain.offsetHeight
        featuredDisplayTextMain.style.animation = null
        featuredDisplayTextMain.style.animationDirection = "normal"
        featuredDisplayTextMain.style.animationPlayState = "running"
    }
}

