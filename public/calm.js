const circle = document.getElementById("breathingCircle");
const startBtn = document.getElementById("startBtn");
const phaseText = document.getElementById("phase");
const secondsText = document.getElementById("seconds");
const affirmationText = document.getElementById("affirmationText");

let running = false;
let countdownInterval;
let affirmationInterval;

/* Affirmation messages */
const affirmations = [
    "You’re doing great.",
    "Focus on the moment.",
    "Everything is okay.",
    "Breathe in calm, breathe out stress.",
    "You are safe.",
    "Relax your shoulders.",
    "Let your mind settle."
];

let affIndex = 0;

/* Switch affirmation every 5 seconds */
function startAffirmations() {
    affirmationInterval = setInterval(() => {
        affirmationText.style.opacity = 0;

        setTimeout(() => {
            affIndex = (affIndex + 1) % affirmations.length;
            affirmationText.textContent = affirmations[affIndex];
            affirmationText.style.opacity = 1;
        }, 1000);

    }, 5000);
}

/* Countdown for each phase */
function startCountdown(duration, callback) {
    let timeLeft = duration;
    secondsText.textContent = timeLeft;

    countdownInterval = setInterval(() => {
        timeLeft--;
        secondsText.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(countdownInterval);
            callback();
        }
    }, 1000);
}

/* Breathing cycle */
function breathe() {
    if (!running) return;

    // Inhale
    phaseText.textContent = "Inhale";
    circle.style.transform = "scale(1.25)";
    startCountdown(4, () => {

        // Hold
        phaseText.textContent = "Hold";
        circle.style.transform = "scale(1.25)";
        startCountdown(2, () => {

            // Exhale
            phaseText.textContent = "Exhale";
            circle.style.transform = "scale(0.9)";
            startCountdown(6, () => {
                breathe(); // restart cycle
            });
        });
    });
}

/* Start/Stop button */
startBtn.addEventListener("click", () => {
    if (!running) {
        running = true;
        startBtn.textContent = "Stop";

        breathe();
        startAffirmations();

    } else {
        running = false;
        startBtn.textContent = "Start";

        // Reset UI
        clearInterval(countdownInterval);
        clearInterval(affirmationInterval);

        phaseText.textContent = "Inhale";
        secondsText.textContent = "4";
        circle.style.transform = "scale(1)";
    }
});