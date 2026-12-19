
const EIcomplex = document.querySelector(".enlargeImageComplex")

function enlargeImage(index) {
    var imageInQuestion = document.querySelector(`.docImage.${index}Image`)

    EIcomplex.classList.add('shown')
}
