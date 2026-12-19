
const EIcomplex = document.querySelector(".enlargeImageComplex")

function enlargeImage(index) {
    var imageInQuestion = document.querySelector(`.docImage.${index}Image`)

    console.log(imageInQuestion.offsetHeight)
    console.log(imageInQuestion.offsetWidth)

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
