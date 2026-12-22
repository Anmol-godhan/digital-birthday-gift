
const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");
const instruction = document.getElementById("instruction");
const continueButton = document.getElementById("continueButton");
const birthdayMusic = document.getElementById("birthdayMusic");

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

// Continue to the gift page
continueButton.addEventListener("click", function () {

    sessionStorage.setItem(
        "birthdayMusicTime",
        birthdayMusic.currentTime
    );

    document.body.classList.add("page-transition");

    setTimeout(function () {
        window.location.href = "gift.html";
    }, 700);
});
