const slides = [{
        "image": "slide1.jpg",
        "tagLine": "Impressions tous formats <span>en boutique et en ligne</span>"
    },
    {
        "image": "slide2.jpg",
        "tagLine": "Tirages haute définition grand format <span>pour vos bureaux et events</span>"
    },
    {
        "image": "slide3.jpg",
        "tagLine": "Grand choix de couleurs <span>de CMJN aux pantones</span>"
    },
    {
        "image": "slide4.png",
        "tagLine": "Autocollants <span>avec découpe laser sur mesure</span>"
    }
];


let imageActuelle = 0;

const arrowright = document.querySelector(".arrow_right");
const arrowleft = document.querySelector(".arrow_left");

const AfficheImages = document.querySelector(".banner-img");

const contenuTexte = document.querySelector("#banner p");

const AfficherBull = document.querySelector(".dots")




for (let i = 0; i < slides.length; i++) {
    AfficherBull.innerHTML += "<div class=\"dot\",> </div>"
}

const dots = document.querySelectorAll(".dot ")
changedot()


function modifierImage() {
    AfficheImages.src = "./assets/images/slideshow/" + slides[imageActuelle].image;
    contenuTexte.innerHTML = slides[imageActuelle].tagLine


}

function changedot() {

    for (let i = 0; i < dots.length; i++)
        if (i === imageActuelle) {
            dots[i].classList.add("dot_selected");
        } else {
            dots[i].classList.remove("dot_selected");
        }



}




arrowright.addEventListener("click", () => {
    console.log("flèche droite");
    const flecheRight = document.querySelector(".banner-img")


    if (imageActuelle === slides.length - 1) {
        imageActuelle = 0;
    } else {
        imageActuelle++;
    }

    modifierImage();

    changedot();
});




arrowleft.addEventListener("click", () => {
    console.log("flèche gauche");

    if (imageActuelle === 0) {
        imageActuelle = slides.length - 1;
    } else {
        imageActuelle--;
    }
    modifierImage();

    changedot();
});