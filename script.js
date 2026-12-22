const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");
const instruction = document.getElementById("instruction");
const continueButton = document.getElementById("continueButton");
const birthdayMusic = document.getElementById("birthdayMusic");

const envelopePage = document.getElementById("envelopePage");
const birthdayPage = document.getElementById("birthdayPage");

// Open envelope

openButton.addEventListener("click", function () {

    birthdayMusic.play().catch(function(error) {
        console.log("Music could not start:", error);
    });

    envelope.classList.add("open");

    instruction.textContent =
        "Your little surprise is waiting inside... ♡";

    openButton.disabled = true;

});

// Floating petals

const petalsContainer = document.getElementById("petals");

const flowerPetals = ["🌸", "🌷", "🌺", "✿"];

for (let i = 0; i < 18; i++) {

    const petal = document.createElement("span");

    petal.classList.add("petal");

    petal.textContent =
        flowerPetals[Math.floor(Math.random() * flowerPetals.length)];

    petal.style.left = Math.random() * 100 + "%";

    petal.style.animationDelay = Math.random() * 9 + "s";

    petal.style.animationDuration =
        (7 + Math.random() * 6) + "s";

    petalsContainer.appendChild(petal);

}

// Continue to birthday page

continueButton.addEventListener("click", function () {

    envelopePage.style.display = "none";

    birthdayPage.style.display = "block";

    window.scrollTo(0, 0);

});

// Back to envelope

function showEnvelope() {

    birthdayPage.style.display = "none";

    envelopePage.style.display = "block";

    window.scrollTo(0, 0);

}
