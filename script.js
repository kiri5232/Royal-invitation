
/* =================================
   THE ROYAL INVITATION
   Main JavaScript
================================= */


/* 1. OPEN INVITATION */

const openButton = document.getElementById("openInvitation");
const welcomeScreen = document.getElementById("welcomeScreen");
const invitationCard = document.getElementById("invitationCard");

if (openButton && welcomeScreen && invitationCard) {

    openButton.addEventListener("click", () => {

        welcomeScreen.classList.add("hidden");
        invitationCard.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* 2. WEDDING COUNTDOWN */

const weddingDate = new Date("December 9, 2026 00:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = document.getElementById("days");
    const hours = document.getElementById("hours");
    const minutes = document.getElementById("minutes");
    const seconds = document.getElementById("seconds");

    if (!days || !hours || !minutes || !seconds) return;

    if (distance <= 0) {

        days.textContent = "00";
        hours.textContent = "00";
        minutes.textContent = "00";
        seconds.textContent = "00";

        return;
    }

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const m = Math.floor((distance / (1000 * 60)) % 60);
    const s = Math.floor((distance / 1000) % 60);

    days.textContent = String(d).padStart(2, "0");
    hours.textContent = String(h).padStart(2, "0");
    minutes.textContent = String(m).padStart(2, "0");
    seconds.textContent = String(s).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


/* 3. FLOWER PETALS ANIMATION */

const petalsContainer = document.getElementById("petals-container");

function createPetal() {

    if (!petalsContainer) return;

    const petal = document.createElement("div");

    petal.textContent = ["🌸", "🌺", "🌼", "✿"][
        Math.floor(Math.random() * 4)
    ];

    petal.style.position = "absolute";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.top = "-30px";
    petal.style.fontSize = (12 + Math.random() * 15) + "px";
    petal.style.opacity = "0.8";
    petal.style.pointerEvents = "none";

    const duration = 5 + Math.random() * 5;
    const drift = (Math.random() - 0.5) * 150;

    petalsContainer.appendChild(petal);

    const animation = petal.animate(
        [
            {
                transform: "translate(0, 0) rotate(0deg)",
                opacity: 0.8
            },
            {
                transform: `translate(${drift}px, 110vh) rotate(720deg)`,
                opacity: 0
            }
        ],
        {
            duration: duration * 1000,
            easing: "linear"
        }
    );

    animation.onfinish = () => {
        petal.remove();
    };

}

if (petalsContainer) {

    setInterval(createPetal, 500);

}


/* 4. GALLERY IMAGE FALLBACK */

const galleryImages = document.querySelectorAll(".gallery img");

galleryImages.forEach((img) => {

    img.addEventListener("error", () => {

        img.style.display = "none";

    });

});


/* 5. CONSOLE MESSAGE */

console.log(
    "%c THE ROYAL INVITATION ",
    "background: #5b1425; color: #d4af62; font-size: 20px; padding: 10px;"
);

console.log("Developed with ❤️ by Rayzen");

